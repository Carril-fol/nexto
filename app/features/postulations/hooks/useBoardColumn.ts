import { useEffect } from "react";
import useSWRInfinite from "swr/infinite";

import { getPostulations } from "@/app/features/postulations/postulations.services";
import { PAGE_SIZE } from "@/app/features/postulations/postulations.constants";

import type { Page } from "@/app/lib/api";
import type { Postulation } from "@/app/features/postulations/postulations.schema";
import type { BoardColumn, KanbanBoardProps } from "@/app/features/postulations/postulations.type";

type ColumnKey = readonly ["board", BoardColumn, KanbanBoardProps["filters"], number];

// One status's postulations, PAGE_SIZE at a time, through the regular paginated list
export const useBoardColumn = (status: BoardColumn, filters: KanbanBoardProps["filters"], register: KanbanBoardProps["register"]) => {
    const { data, error, size, setSize, isLoading, isValidating, mutate } = useSWRInfinite(
        (index: number, previous: Page<Postulation> | null): ColumnKey | null =>
            previous && index * PAGE_SIZE >= previous.total ? null : ["board", status, filters, index],
        ([, , { q, priority, sort }, index]: ColumnKey) =>
            getPostulations({ limit: PAGE_SIZE, offset: index * PAGE_SIZE, q, status, priority, sort }),
    );

    useEffect(() => register(status, () => mutate()), [register, status, mutate]);

    const items = data?.flatMap((page) => page.items) ?? [];
    const total = data?.[0]?.total ?? 0;

    return {
        items,
        total,
        error: error ? "No se pudo cargar esta columna." : null,
        loading: isLoading,
        loadingMore: isValidating && size > (data?.length ?? 0),
        hasMore: items.length < total,
        loadMore: () => setSize(size + 1),
    };
};
