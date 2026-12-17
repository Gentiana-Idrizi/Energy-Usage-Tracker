import { buildQuery, request } from "./client";

export const statsApi = {
  summary: (device, pricePerKwh) =>
    request(`/stats${buildQuery({ device, price_per_kwh: pricePerKwh })}`),
  daily: (device) => request(`/stats/daily${buildQuery({ device })}`),
};
