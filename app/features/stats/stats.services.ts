import { api } from "@/app/lib/api";
import { STATS_PREFIX } from "@/app/features/stats/stats.constants";

export type Stats = {
    total: number;
    responded: number;
    response_rate: number; // 0 to 1
    avg_days_to_response: number | null;
    weekly: { week_start: string; count: number }[]; // oldest first, week_start is a Monday (YYYY-MM-DD)
};

export async function getStats(): Promise<Stats> {
    const response = await api.get<Stats>(`${STATS_PREFIX}/`);
    return response.data;
}
