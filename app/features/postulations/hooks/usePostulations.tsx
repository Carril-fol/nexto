import { useState } from "react";
import useSWR from "swr";

import { Postulation } from "@/app/features/postulations/postulations.schema";
import { getPostulations, searchPostulations } from "@/app/features/postulations/postulations.services";
import { useCountPostulations } from "@/app/features/postulations/hooks/useCountPostulations";

const PAGE_SIZE = 20;

export const usePostulations = () => {
    const [term, setTerm] = useState("");
    const [page, setPage] = useState(1);
    const [editing, setEditing] = useState<Postulation | null>(null);
    const [deleting, setDeleting] = useState<Postulation | null>(null);

    const offset = (page - 1) * PAGE_SIZE;
    const { data, error, isValidating, mutate } = useSWR(
        ["postulations", term, page],
        () => term ? searchPostulations(term, PAGE_SIZE, offset) : getPostulations(PAGE_SIZE, offset),
        { keepPreviousData: true, revalidateOnFocus: false },
    );

    const { reloadCounts } = useCountPostulations();

    const postulations = data?.items ?? [];

    const search = (value: string) => {
        setTerm(value.trim());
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
        editing,
        setEditing,
        deleting,
        setDeleting,
        error: error ? "No se pudieron cargar las postulaciones." : null,
        loading: isValidating,
        loadPostulations,
        handleDeleted,
        search,
        page,
        setPage,
        totalPages: Math.ceil((data?.total ?? 0) / PAGE_SIZE),
    };
};