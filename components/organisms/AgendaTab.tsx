"use client";

import AgendaMonthCard from "@/components/molecules/AgendaMonthCard";
import type { VerbeterplanningActions } from "@/hooks/useVerbeterplanning";
import { AGENDA_MONTHS } from "@/lib/verbeterplanning/constants";
import type { AgendaEntry } from "@/lib/verbeterplanning/types";

interface AgendaTabProps {
  agenda: AgendaEntry[];
  actions: VerbeterplanningActions;
}

const STATUS_LABEL: Record<string, { text: string; color: string }> = {
  saving: { text: "Opslaan…", color: "var(--muted)" },
  saved: { text: "✓ Opgeslagen", color: "var(--green)" },
  error: { text: "⚠ Opslaan mislukt", color: "var(--red)" },
};

export default function AgendaTab({ agenda, actions }: AgendaTabProps) {
  const status = actions.agendaSaveStatus;
  const label = status !== "idle" ? STATUS_LABEL[status] : null;

  return (
    <div className="agenda-wrap">
      <div className="agenda-intro" style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span>Plan per maand het MT-overleg — 18 maanden vooruit vanaf juni 2026.</span>
        {label && (
          <span style={{ color: label.color, fontWeight: 700, fontSize: 11.5 }}>{label.text}</span>
        )}
        {status === "error" && (
          <button
            type="button"
            className="btn-sm danger"
            onClick={actions.retryAgendaSaves}
          >
            Opnieuw proberen
          </button>
        )}
      </div>
      <div className="agenda-grid">
        {AGENDA_MONTHS.map((monthLabel, monthIndex) => {
          const entry = agenda[monthIndex];
          if (!entry) return null;
          return (
            <AgendaMonthCard
              key={`${monthLabel.y}-${monthLabel.m}`}
              monthLabel={monthLabel}
              entry={entry}
              onChange={(field, value) =>
                actions.updateAgendaField(monthIndex, field, value)
              }
              onBlurField={(field, value) =>
                actions.flushAgendaField(monthIndex, field, value)
              }
            />
          );
        })}
      </div>
    </div>
  );
}
