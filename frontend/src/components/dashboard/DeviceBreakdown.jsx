import { DEVICE_COLORS } from "../../config/constants";
import { formatNumber } from "../../utils/format";
import CardHeading from "../common/CardHeading";
import EmptyState from "../common/EmptyState";

function summarizeByDevice(readings) {
  const totals = readings.reduce((acc, reading) => {
    acc[reading.device] = (acc[reading.device] || 0) + reading.kwh;
    return acc;
  }, {});

  const grandTotal = Object.values(totals).reduce((sum, value) => sum + value, 0);

  return Object.entries(totals)
    .map(([device, kwh]) => ({
      device,
      kwh,
      percent: grandTotal ? (kwh / grandTotal) * 100 : 0,
    }))
    .sort((a, b) => b.kwh - a.kwh);
}

function DeviceRow({ device, kwh, percent, color }) {
  return (
    <div className="device-row">
      <div className="d-flex justify-content-between align-items-baseline mb-1 gap-2">
        <span className="fw-medium text-truncate">{device}</span>
        <span className="small text-secondary text-nowrap">
          <span className="fw-semibold text-body">{formatNumber(kwh)} kWh</span>
          {" · "}
          {percent.toFixed(0)}%
        </span>
      </div>
      <div
        className="progress"
        role="progressbar"
        aria-label={`${device} share`}
        aria-valuenow={Math.round(percent)}
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <div className={`progress-bar bg-${color}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export default function DeviceBreakdown({ readings }) {
  const rows = summarizeByDevice(readings);

  return (
    <div className="card h-100">
      <div className="card-body">
        <CardHeading
          icon="bi-pie-chart"
          tone="warning"
          title="Usage by device"
          subtitle="Share of total consumption"
        />

        {rows.length === 0 ? (
          <EmptyState icon="bi-plug" message="No devices yet." />
        ) : (
          rows.map((row, index) => (
            <DeviceRow key={row.device} {...row} color={DEVICE_COLORS[index % DEVICE_COLORS.length]} />
          ))
        )}
      </div>
    </div>
  );
}
