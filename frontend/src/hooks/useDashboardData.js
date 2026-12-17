import { useCallback, useEffect, useState } from "react";
import { devicesApi, readingsApi } from "../api/readingsApi";
import { statsApi } from "../api/statsApi";
import { PRICE_PER_KWH } from "../config/constants";

const initialData = {
  readings: [],
  devices: [],
  stats: null,
  daily: [],
};

export function useDashboardData(device) {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    try {
      const [readings, devices, stats, daily] = await Promise.all([
        readingsApi.list(device),
        devicesApi.list(),
        statsApi.summary(device, PRICE_PER_KWH),
        statsApi.daily(device),
      ]);
      setData({ readings, devices, stats, daily });
      setError("");
    } catch {
      setError("Could not connect to the API. Make sure the backend is running on port 8000.");
    } finally {
      setLoading(false);
    }
  }, [device]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addReading = useCallback(
    async (reading) => {
      await readingsApi.create(reading);
      await refresh();
    },
    [refresh]
  );

  const deleteReading = useCallback(
    async (id) => {
      try {
        await readingsApi.remove(id);
        await refresh();
      } catch {
        setError("Could not delete the reading.");
      }
    },
    [refresh]
  );

  return { ...data, loading, error, addReading, deleteReading };
}
