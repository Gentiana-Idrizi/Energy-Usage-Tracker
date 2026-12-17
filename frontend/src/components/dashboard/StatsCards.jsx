import { formatNumber } from "../../utils/format";

function buildCards(stats) {
  return [
    {
      label: "Total consumption",
      icon: "bi-lightning-charge",
      tone: "primary",
      value: stats && formatNumber(stats.total_kwh),
      unit: "kWh",
      hint: "All selected readings",
    },
    {
      label: "Daily average",
      icon: "bi-graph-up-arrow",
      tone: "success",
      value: stats && formatNumber(stats.daily_average_kwh),
      unit: "kWh",
      hint: "Per recorded day",
    },
    {
      label: "Estimated cost",
      icon: "bi-currency-euro",
      tone: "warning",
      value: stats && formatNumber(stats.estimated_cost),
      unit: "€",
      hint: stats && `At ${stats.price_per_kwh} €/kWh`,
    },
    {
      label: "Readings",
      icon: "bi-list-check",
      tone: "info",
      value: stats && stats.readings_count,
      unit: "",
      hint: "Entries recorded",
    },
  ];
}

function StatCard({ label, icon, tone, value, unit, hint, loading }) {
  return (
    <div className="card stat-card h-100">
      <div className="card-body">
        <div className={`stat-icon bg-${tone}-subtle text-${tone}`}>
          <i className={`bi ${icon}`} />
        </div>
        <div className="stat-label">{label}</div>

        {loading ? (
          <div className="placeholder-glow mt-1">
            <span className="placeholder col-8 rounded" />
          </div>
        ) : (
          <div className="stat-value">
            {value} <span className="stat-unit">{unit}</span>
          </div>
        )}

        <div className="stat-hint d-none d-sm-block">{hint}</div>
      </div>
    </div>
  );
}

export default function StatsCards({ stats, loading }) {
  return (
    <div className="row g-3 g-lg-4 mb-4">
      {buildCards(stats).map((card) => (
        <div className="col-6 col-lg-3" key={card.label}>
          <StatCard {...card} loading={loading} />
        </div>
      ))}
    </div>
  );
}
