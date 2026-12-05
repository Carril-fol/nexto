import useSWR from "swr";

import { getStats } from "@/app/features/stats/stats.services";

export const useStats = () => {
    const { data, error, isLoading } = useSWR("stats", getStats);
    return { stats: data, loading: isLoading, error: error ? "No se pudieron cargar las estadísticas." : null };
};
