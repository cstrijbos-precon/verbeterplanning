"use client";

import KpiQuarterCell from "@/components/molecules/KpiQuarterCell";
import type { SaveStatus } from "@/hooks/verbeterplanning/useAgendaMutations";
import {
  KPI_QUARTERS,
  type KpiType,
  MAX_KPIS_PER_PROJECT,
} from "@/lib/verbeterplanning/constants";
import type { Kpi } from "@/lib/verbeterplanning/types";

interface KpiTrackingBlockProps {
  kpis: Kpi[];
  onAddKpi: () => void;
  onEditKpi: (
    kpiId: string,
    patch: { type?: KpiType; description?: string },
  ) => void;
  onDeleteKpi: (kpiId: string) => void;
  onCycleKpiStatus: (kpiId: string, quarterIndex: number) => void;
  onChangeKpiNote: (kpiId: string, quarterIndex: number, note: string) => void;
  onBlurKpiNote: (kpiId: string, quarterIndex: number, note: string) => void;
  noteSaveStatus: SaveStatus;
  onRetryNoteSaves: () => void;
}

const STATUS_LABEL: Record<string, { text: string; color: string }> = {
  saving: { text: "Opslaan…", color: "var(--muted)" },
  saved: { text: "✓ Opgeslagen", color: "var(--green)" },
  error: { text: "⚠ Opmerking opslaan mislukt", color: "var(--red)" },
};

export default function KpiTrackingBlock({
  kpis,
  onAddKpi,
  onEditKpi,
  onDeleteKpi,
  onCycleKpiStatus,
  onChangeKpiNote,
  onBlurKpiNote,
  noteSaveStatus,
  onRetryNoteSaves,
}: KpiTrackingBlockProps) {
  const label = noteSaveStatus !== "idle" ? STATUS_LABEL[noteSaveStatus] : null;

  return (
    <div className="kpi-block">
      <div className="kpi-block-header">
        <span className="section-label">KPI-tracking</span>
        {label && <span style={{ color: label.color, fontWeight: 700, fontSize: 11 }}>{label.text}</span>}
        {noteSaveStatus === "error" && (
          <button type="button" className="btn-sm danger" onClick={onRetryNoteSaves}>
            Opnieuw proberen
          </button>
        )}
      </div>

      {kpis.length === 0 && (
        <div className="kpi-empty-note">Nog geen KPI's voor dit project.</div>
      )}

      {kpis.map((kpi) => (
        <div className="kpi-row" key={kpi.id}>
          <div className="kpi-row-top">
            <select
              className="kpi-type-select"
              value={kpi.type}
              onChange={(e) =>
                onEditKpi(kpi.id, { type: e.target.value as KpiType })
              }
            >
              <option value="activiteit">Activiteit</option>
              <option value="resultaat">Resultaat</option>
            </select>
            <input
              className="kpi-desc-input"
              placeholder="Beschrijf de KPI…"
              defaultValue={kpi.description}
              onBlur={(e) => onEditKpi(kpi.id, { description: e.target.value })}
            />
            <button
              type="button"
              className="kpi-remove-btn"
              style={{ background: "none", border: "none", font: "inherit" }}
              onClick={() => onDeleteKpi(kpi.id)}
            >
              ✕ verwijder
            </button>
          </div>
          <div className="kpi-quarters">
            {KPI_QUARTERS.map((label, quarterIndex) => {
              const quarter = kpi.quarters[quarterIndex];
              if (!quarter) return null;
              return (
                <KpiQuarterCell
                  key={label}
                  label={label}
                  quarter={quarter}
                  onCycleStatus={() => onCycleKpiStatus(kpi.id, quarterIndex)}
                  onChangeNote={(note) =>
                    onChangeKpiNote(kpi.id, quarterIndex, note)
                  }
                  onBlurNote={() =>
                    onBlurKpiNote(kpi.id, quarterIndex, quarter.note)
                  }
                />
              );
            })}
          </div>
        </div>
      ))}

      {kpis.length < MAX_KPIS_PER_PROJECT && (
        <button
          type="button"
          className="add-kpi-row"
          style={{ background: "none", border: "none", font: "inherit" }}
          onClick={onAddKpi}
        >
          + KPI toevoegen
        </button>
      )}
    </div>
  );
}
