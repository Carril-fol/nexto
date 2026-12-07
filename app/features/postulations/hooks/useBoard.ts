import { useCallback, useRef, useState } from "react";

import { updatePostulations } from "@/app/features/postulations/postulations.services";
import { useCountPostulations } from "@/app/features/postulations/hooks/useCountPostulations";

import type { Postulation } from "@/app/features/postulations/postulations.schema";
import type { BoardColumn } from "@/app/features/postulations/postulations.type";

// Each column fetches its own pages; the board only moves cards and tells columns to reload
export const useBoard = () => {
    const columns = useRef(new Map<BoardColumn, () => Promise<unknown>>());
    const [moving, setMoving] = useState<Record<string, Postulation>>({});
    const [moveError, setMoveError] = useState<string | null>(null);
    const { reloadCounts } = useCountPostulations();

    const register = useCallback((status: BoardColumn, reload: () => Promise<unknown>) => {
        columns.current.set(status, reload);
        return () => {
            columns.current.delete(status);
        };
    }, []);

    const move = async (postulation: Postulation, status: BoardColumn) => {
        if (postulation.status === status) return;
        setMoveError(null);
        // Shown in the new column right away; on failure it simply goes back
        setMoving((current) => ({ ...current, [postulation.id]: { ...postulation, status } }));
        try {
            await updatePostulations({ id: postulation.id, data: { status } });
            await Promise.all([columns.current.get(postulation.status)?.(), columns.current.get(status)?.()]);
            reloadCounts();
        } catch {
            setMoveError(`No se pudo mover "${postulation.position}".`);
        } finally {
            setMoving((current) => {
                const rest = { ...current };
                delete rest[postulation.id];
                return rest;
            });
        }
    };

    const reloadBoard = () => {
        reloadCounts();
        columns.current.forEach((reload) => reload());
    };

    return { moving, moveError, register, move, reloadBoard };
};
