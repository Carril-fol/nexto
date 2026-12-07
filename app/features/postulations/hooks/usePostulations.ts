import { useState } from "react";
import useSWR from "swr";

import { Postulation } from "@/app/features/postulations/postulations.schema";
import { getPostulations } from "@/app/features/postulations/postulations.services";
import { useCountPostulations } from "@/app/features/postulations/hooks/useCountPostulations";
import { ALL_STATUS, PAGE_SIZE } from "@/app/features/postulations/postulations.constants";

import type { PostulationSort, PostulationsView, PriorityFilter, StatusFilter } from "@/app/features/postulations/postulations.type";

export const usePostulations = () => {
    const [term, setTerm] = useState("");
    const [status, setStatus] = useState<StatusFilter>(ALL_STATUS);
    const [priority, setPriority] = useState<PriorityFilter>(ALL_STATUS);
    const [sort, setSort] = useState<PostulationSort>("newest");
    const [page, setPage] = useState(1);
    const [view, setView] = useState<PostulationsView>("list");
    const [editing, setEditing] = useState<Postulation | null>(null);
    const [deleting, setDeleting] = useState<Postulation | null>(null);

    const offset = (page - 1) * PAGE_SIZE;
    const { data, error, isValidating, mutate } = useSWR(
        // The board fetches its own data, so the list stays idle while it's shown
        view === "list" ? ["postulations", term, status, priority, sort, page] : null,
        () => getPostulations({
            limit: PAGE_SIZE,
            offset,
            q: term,
            status: status === ALL_STATUS ? undefined : status,
            priority: priority === ALL_STATUS ? undefined : priority,
            sort,
        }),
        { keepPreviousData: true },
    );

    const { reloadCounts } = useCountPostulations();

    const postulations = data?.items ?? [];

    const search = (value: string) => {
        setTerm(value.trim());
        setPage(1);
    };

    const changeStatus = (value: StatusFilter) => {
        setStatus(value);
        setPage(1);
    };

    const changePriority = (value: PriorityFilter) => {
        setPriority(value);
        setPage(1);
    };

    const changeSort = (value: PostulationSort) => {
        setSort(value);
        setPage(1);
    };

    const loadPostulations = () => {
        reloadCounts();
        mutate();
    };

    const handleDeleted = () => {
        reloadCounts();
        // al borrar la última fila de la página, esa página deja de existir
        if (postulations.length === 1 && page > 1) setPage(page - 1);
        else mutate();
    };

    return {
        postulations,
        term,
        view,
        setView,
        editing,
        setEditing,
        deleting,
        setDeleting,
        error: error ? "No se pudieron cargar las postulaciones." : null,
        loading: isValidating,
        loadPostulations,
        handleDeleted,
        search,
        status,
        changeStatus,
        priority,
        changePriority,
        sort,
        changeSort,
        page,
        setPage,
        totalPages: Math.ceil((data?.total ?? 0) / PAGE_SIZE),
    };
};