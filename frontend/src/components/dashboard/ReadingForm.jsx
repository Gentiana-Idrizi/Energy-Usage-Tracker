import { useState } from "react";
import { todayIso } from "../../utils/format";
import CardHeading from "../common/CardHeading";

const SUCCESS_MESSAGE_DURATION = 2500;

function validate({ device, kwh }) {
  if (!device.trim()) return "Please enter a device or room.";
  if (!(parseFloat(kwh) > 0)) return "Consumption must be a positive number.";
  return "";
}

export default function ReadingForm({ devices, onAdd }) {
  const [form, setForm] = useState({ date: todayIso(), device: "", kwh: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [saving, setSaving] = useState(false);

  function updateField(field) {
    return (e) => setForm((current) => ({ ...current, [field]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const validationError = validate(form);
    if (validationError) {
      setError(validationError);
      return;
    }

    setSaving(true);
    setError("");
    try {
      await onAdd({ date: form.date, device: form.device.trim(), kwh: parseFloat(form.kwh) });
      setForm((current) => ({ ...current, kwh: "" }));
      setSuccess(true);
      setTimeout(() => setSuccess(false), SUCCESS_MESSAGE_DURATION);
    } catch {
      setError("Could not save the reading. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="card h-100">
      <div className="card-body">
        <CardHeading icon="bi-plus-lg" tone="success" title="Add reading" subtitle="Record a new measurement" />

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="date" className="form-label">Date</label>
            <input
              id="date"
              type="date"
              className="form-control"
              value={form.date}
              max={todayIso()}
              onChange={updateField("date")}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="device" className="form-label">Device / room</label>
            <input
              id="device"
              className="form-control"
              list="device-options"
              placeholder="e.g. Kitchen"
              value={form.device}
              onChange={updateField("device")}
            />
            <datalist id="device-options">
              {devices.map((device) => (
                <option key={device} value={device} />
              ))}
            </datalist>
          </div>

          <div className="mb-3">
            <label htmlFor="kwh" className="form-label">Consumption</label>
            <div className="input-group">
              <input
                id="kwh"
                type="number"
                step="0.01"
                min="0"
                inputMode="decimal"
                className="form-control"
                placeholder="e.g. 4.5"
                value={form.kwh}
                onChange={updateField("kwh")}
              />
              <span className="input-group-text">kWh</span>
            </div>
          </div>

          {error && (
            <div className="alert alert-danger d-flex align-items-center gap-2 py-2 small" role="alert">
              <i className="bi bi-exclamation-circle" /> {error}
            </div>
          )}
          {success && (
            <div className="alert alert-success d-flex align-items-center gap-2 py-2 small" role="status">
              <i className="bi bi-check-circle" /> Reading added.
            </div>
          )}

          <button type="submit" className="btn btn-primary w-100" disabled={saving}>
            {saving ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" /> Saving...
              </>
            ) : (
              <>
                <i className="bi bi-plus-circle me-2" /> Add reading
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
