import { buildQuery, request } from "./client";

export const readingsApi = {
  list: (device) => request(`/readings${buildQuery({ device })}`),
  create: (reading) => request("/readings", { method: "POST", body: reading }),
  remove: (id) => request(`/readings/${id}`, { method: "DELETE" }),
};

export const devicesApi = {
  list: () => request("/devices"),
};
