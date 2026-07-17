"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { VerbeterplanningBoard } from "@/lib/verbeterplanning/types";
import * as client from "@/services/verbeterplanning-client";

type SetBoard = React.Dispatch<React.SetStateAction<VerbeterplanningBoard | null>>;
type AgendaField = "datum" | "projecten" | "opmerkingen";

export type SaveStatus = "idle" | "saving" | "saved" | "error";

interface PendingSave {
  monthIndex: number;
  field: AgendaField;
  value: string;
}

const FIELD_DEBOUNCE_MS = 1500;
const SAVED_MESSAGE_MS = 2000;

export function useAgendaMutations(setBoard: SetBoard) {
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const failedSaves = useRef(new Map<string, PendingSave>());
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");

  useEffect(() => {
    const current = timers.current;
    return () => {
      for (const timer of current.values()) clearTimeout(timer);
    };
  }, []);

  const performSave = useCallback(async (monthIndex: number, field: AgendaField, value: string) => {
    const key = `${monthIndex}-${field}`;
    setSaveStatus("saving");
    try {
      await client.setAgendaField(monthIndex, { [field]: value });
      failedSaves.current.delete(key);
      setSaveStatus(failedSaves.current.size > 0 ? "error" : "saved");
      if (failedSaves.current.size === 0) {
        setTimeout(() => setSaveStatus((prev) => (prev === "saved" ? "idle" : prev)), SAVED_MESSAGE_MS);
      }
    } catch {
      failedSaves.current.set(key, { monthIndex, field, value });
      setSaveStatus("error");
    }
  }, []);

  const send = useCallback(
    (monthIndex: number, field: AgendaField, value: string) => {
      const timerKey = `${monthIndex}-${field}`;
      const existing = timers.current.get(timerKey);
      if (existing) clearTimeout(existing);
      timers.current.set(
        timerKey,
        setTimeout(() => {
          timers.current.delete(timerKey);
          void performSave(monthIndex, field, value);
        }, FIELD_DEBOUNCE_MS),
      );
    },
    [performSave],
  );

  const updateAgendaField = useCallback(
    (monthIndex: number, field: AgendaField, value: string) => {
      setBoard((prev) => {
        if (!prev) return prev;
        const agenda = prev.agenda.map((entry) =>
          entry.monthIndex === monthIndex ? { ...entry, [field]: value } : entry,
        );
        return { ...prev, agenda };
      });
      send(monthIndex, field, value);
    },
    [setBoard, send],
  );

  const flushAgendaField = useCallback(
    (monthIndex: number, field: AgendaField, value: string) => {
      const timerKey = `${monthIndex}-${field}`;
      const existing = timers.current.get(timerKey);
      if (existing) {
        clearTimeout(existing);
        timers.current.delete(timerKey);
      }
      void performSave(monthIndex, field, value);
    },
    [performSave],
  );

  const retryFailedSaves = useCallback(() => {
    const pending = [...failedSaves.current.values()];
    for (const item of pending) {
      void performSave(item.monthIndex, item.field, item.value);
    }
  }, [performSave]);

  return { updateAgendaField, flushAgendaField, agendaSaveStatus: saveStatus, retryAgendaSaves: retryFailedSaves };
}
