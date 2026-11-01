import { useEffect, useState } from "react";

import { Postulation } from "@/app/features/postulations/postulations.schema";
import { getPostulations } from "@/app/features/postulations/postulations.services";

const PAGE_SIZE = 20;

export const useTablePostulations = () => {
    const [postulations, setPostulations] = useState<Postulation[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [error, setError] = useState<string | null>(null);

    const [editing, setEditing] = useState<Postulation | null>(null);
    const [deleting, setDeleting] = useState<Postulation | null>(null);
    const [reloadKey, setReloadKey] = useState(0);
    const [loadedKey, setLoadedKey] = useState<string | null>(null);
    const requestKey = `${page}-${reloadKey}`;

    useEffect(() => {
        let stale = false;
        getPostulations(PAGE_SIZE, (page - 1) * PAGE_SIZE)
            .then(data => {
                if (stale) return;
                setPostulations(data.items);
                setTotal(data.total);
                setError(null);
                setLoadedKey(requestKey);
            })
            .catch(() => {
                if (stale) return;
                setError("No se pudieron cargar las postulaciones.");
                setLoadedKey(requestKey);
            });
        return () => {
            stale = true;
        };
    }, [page, requestKey]);

    const loadPostulations = () => setReloadKey(key => key + 1);

    return { postulations, editing, setEditing, deleting, setDeleting, error, loading: loadedKey !== requestKey, loadPostulations, page, setPage, totalPages: Math.ceil(total / PAGE_SIZE) }
}
