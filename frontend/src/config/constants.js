export const API_BASE_URL = `${import.meta.env.VITE_API_URL ?? "http://localhost:8000"}/api`;

export const PRICE_PER_KWH = Number(import.meta.env.VITE_PRICE_PER_KWH ?? 0.08);

export const READINGS_PAGE_SIZE = 10;

export const DEVICE_COLORS = ["primary", "success", "warning", "info", "danger", "secondary"];

export const CHART_THEME = {
  barStart: "#2563eb",
  barEnd: "#60a5fa",
  grid: "#e2e8f0",
  tick: "#64748b",
  cursor: "rgba(37, 99, 235, 0.06)",
};
