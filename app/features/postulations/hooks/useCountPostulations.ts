import useSWR from "swr";

import { getCountOfPostulations } from "@/app/features/postulations/postulations.services";

export const useCountPostulations = () => {
    const { data, mutate } = useSWR("postulations-count", getCountOfPostulations);

    return { counts: data, reloadCounts: () => mutate() };
};
