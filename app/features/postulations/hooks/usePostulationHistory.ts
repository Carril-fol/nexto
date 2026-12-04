import useSWR from "swr";

import { getPostulationHistory } from "@/app/features/postulations/postulations.services";

export const usePostulationHistory = (id: string) => {
    const { data, error, isLoading } = useSWR(["postulation-history", id], () => getPostulationHistory(id));

    return { history: data ?? [], error: error ? "No se pudo cargar el historial." : null, loading: isLoading };
};
