import type { MonthlySummary, MonthlyZoneDistribution } from "@/lib/tendencia";

type Metric = { label: string; value: string; ok: boolean | null };

type Props = {
  title: string;
  periodLabel: string;
  summary: MonthlySummary;
  distribution: MonthlyZoneDistribution;
  thresholds?: Record<string, number>;
};

function metricStatus(ok: boolean | null): "ok" | "bad" | "na" {
  if (ok == null) return "na";
  return ok ? "ok" : "bad";
}

export function MonthPeriodCard({
  title,
  periodLabel,
  summary,
  distribution,
  thresholds = {},
}: Props) {
  const thSleep = thresholds.sleep_h ?? 7.0;
  const thSleepScore = thresholds.sleep_score ?? 75;
  const thHrv = thresholds.hrv ?? 48;
  const thStress = thresholds.stress_max ?? 35;
  const thBb = thresholds.bb_change ?? 30;

  const sh = summary.sleepHours.averageValue;
  const ss = summary.sleepScore.averageValue;
  const hrv = summary.hrv.averageValue;
  const stress = summary.stress.averageValue;
  const bb = summary.bodyBatteryChange.averageValue;
  const acwr = summary.acwr.averageValue;
  const vo2 = summary.vo2max.averageValue;

  const metrics: Metric[] = [
    {
      label: "Sueño",
      value: sh != null ? `${sh.toFixed(1)} h prom.` : "—",
      ok: sh != null ? sh >= thSleep : null,
    },
    {
      label: "Puntuación de sueño",
      value: ss != null ? `${ss} prom.` : "—",
      ok: ss != null ? ss >= thSleepScore : null,
    },
    {
      label: "HRV",
      value: hrv != null ? `${hrv} ms prom.` : "—",
      ok: hrv != null ? hrv >= thHrv : null,
    },
    {
      label: "Estrés",
      value: stress != null ? `${stress} prom.` : "—",
      ok: stress != null ? stress <= thStress : null,
    },
    {
      label: "Δ Body Battery",
      value:
        bb != null ? `${bb > 0 ? "+" : ""}${bb} prom.` : "—",
      ok: bb != null ? bb >= thBb : null,
    },
    {
      label: "ACWR",
      value: acwr != null ? `${acwr.toFixed(2)} prom.` : "—",
      ok: acwr != null ? acwr <= 1.3 : null,
    },
    {
      label: "VO₂max",
      value: vo2 != null ? `${vo2.toFixed(1)} prom.` : "—",
      ok: null,
    },
  ];

  return (
    <section className="card">
      <h2 className="mt-0">{title}</h2>
      <p className="muted m-0 mb-1">{periodLabel}</p>
      <p className="load-line m-0 mb-1">
        {summary.zoneCompliancePct}% días en VERDE · {distribution.totalDays} día
        {distribution.totalDays === 1 ? "" : "s"} con registro
      </p>
      <div className="metrics-grid">
        {metrics.map((m) => (
          <div key={m.label} className={`metric-cell ${metricStatus(m.ok)}`}>
            <div className="metric-label-row">
              <span className="metric-label">{m.label}</span>
              {m.ok === true ? (
                <span className="metric-status-badge ok" title="En rango óptimo" aria-label="Óptimo">
                  ✓
                </span>
              ) : m.ok === false ? (
                <span className="metric-status-badge bad" title="Requiere atención" aria-label="Atención">
                  !
                </span>
              ) : null}
            </div>
            <span className="metric-value">{m.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
