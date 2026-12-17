import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CHART_THEME } from "../../config/constants";
import { formatLongDate, formatNumber, formatShortDate } from "../../utils/format";
import CardHeading from "../common/CardHeading";
import EmptyState from "../common/EmptyState";

const axisTick = { fontSize: 12, fill: CHART_THEME.tick };

const tooltipStyle = {
  borderRadius: 10,
  border: `1px solid ${CHART_THEME.grid}`,
  boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)",
};

function findPeakDay(data) {
  return data.reduce((max, day) => (day.kwh > (max?.kwh ?? 0) ? day : max), null);
}

export default function UsageChart({ data }) {
  const peak = findPeakDay(data);

  return (
    <div className="card h-100">
      <div className="card-body">
        <CardHeading icon="bi-bar-chart-line" title="Daily consumption" subtitle="Total kWh per day">
          {peak && (
            <span className="badge rounded-pill text-bg-light border d-none d-sm-inline-block">
              Peak: {formatNumber(peak.kwh)} kWh · {formatShortDate(peak.date)}
            </span>
          )}
        </CardHeading>

        {data.length === 0 ? (
          <EmptyState icon="bi-bar-chart" message="No data yet. Add a reading to see the chart." />
        ) : (
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 8, right: 4, left: -8, bottom: 0 }}>
                <defs>
                  <linearGradient id="barFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={CHART_THEME.barStart} />
                    <stop offset="100%" stopColor={CHART_THEME.barEnd} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={CHART_THEME.grid} />
                <XAxis
                  dataKey="date"
                  tickFormatter={formatShortDate}
                  tick={axisTick}
                  tickLine={false}
                  axisLine={false}
                  minTickGap={16}
                />
                <YAxis tick={axisTick} tickLine={false} axisLine={false} width={44} />
                <Tooltip
                  cursor={{ fill: CHART_THEME.cursor }}
                  labelFormatter={formatLongDate}
                  formatter={(value) => [`${formatNumber(value)} kWh`, "Consumption"]}
                  contentStyle={tooltipStyle}
                />
                <Bar dataKey="kwh" fill="url(#barFill)" radius={[6, 6, 0, 0]} maxBarSize={38} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
