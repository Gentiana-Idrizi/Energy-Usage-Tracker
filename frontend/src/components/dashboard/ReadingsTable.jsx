import { useEffect, useState } from "react";
import { READINGS_PAGE_SIZE } from "../../config/constants";
import { formatLongDate, formatNumber } from "../../utils/format";
import CardHeading from "../common/CardHeading";
import EmptyState from "../common/EmptyState";

function DeleteButton({ onClick }) {
  return (
    <button
      type="button"
      className="btn btn-outline-danger btn-sm btn-icon"
      onClick={onClick}
      title="Delete reading"
      aria-label="Delete reading"
    >
      <i className="bi bi-trash3" />
    </button>
  );
}

function DesktopTable({ readings, onDelete }) {
  return (
    <div className="table-responsive d-none d-md-block">
      <table className="table readings-table align-middle mb-0">
        <thead>
          <tr>
            <th>Date</th>
            <th>Device</th>
            <th className="text-end">Consumption</th>
            <th className="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          {readings.map((reading) => (
            <tr key={reading.id}>
              <td className="text-nowrap">{formatLongDate(reading.date)}</td>
              <td>
                <span className="device-chip">
                  <i className="bi bi-plug" /> {reading.device}
                </span>
              </td>
              <td className="text-end fw-semibold text-nowrap">{formatNumber(reading.kwh)} kWh</td>
              <td className="text-end">
                <DeleteButton onClick={() => onDelete(reading)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MobileList({ readings, onDelete }) {
  return (
    <div className="d-md-none">
      {readings.map((reading) => (
        <div className="reading-item" key={reading.id}>
          <div className="min-w-0">
            <div className="fw-semibold text-truncate">{reading.device}</div>
            <div className="reading-date">{formatLongDate(reading.date)}</div>
          </div>
          <div className="d-flex align-items-center gap-2">
            <span className="reading-kwh">{formatNumber(reading.kwh)} kWh</span>
            <DeleteButton onClick={() => onDelete(reading)} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ReadingsTable({ readings, onDelete }) {
  const [visible, setVisible] = useState(READINGS_PAGE_SIZE);

  useEffect(() => setVisible(READINGS_PAGE_SIZE), [readings.length]);

  const shown = readings.slice(0, visible);
  const remaining = readings.length - visible;

  function confirmDelete(reading) {
    const confirmed = window.confirm(
      `Delete ${reading.kwh} kWh for ${reading.device} on ${reading.date}?`
    );
    if (confirmed) onDelete(reading.id);
  }

  return (
    <div className="card h-100">
      <div className="card-body">
        <CardHeading icon="bi-table" tone="info" title="Readings" subtitle="Most recent first">
          <span className="badge rounded-pill text-bg-light border">{readings.length} total</span>
        </CardHeading>

        {readings.length === 0 ? (
          <EmptyState icon="bi-inbox" message="No readings yet." />
        ) : (
          <>
            <DesktopTable readings={shown} onDelete={confirmDelete} />
            <MobileList readings={shown} onDelete={confirmDelete} />

            {remaining > 0 && (
              <div className="text-center mt-3">
                <button
                  type="button"
                  className="btn btn-light border"
                  onClick={() => setVisible((count) => count + READINGS_PAGE_SIZE)}
                >
                  Show more ({remaining} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
