export default function DeviceFilter({ devices, value, onChange }) {
  return (
    <div className="device-filter">
      <label htmlFor="deviceFilter" className="form-label small text-secondary mb-1">
        Filter by device
      </label>
      <div className="input-group">
        <span className="input-group-text bg-white">
          <i className="bi bi-funnel" />
        </span>
        <select
          id="deviceFilter"
          className="form-select"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="">All devices</option>
          {devices.map((device) => (
            <option key={device} value={device}>
              {device}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
