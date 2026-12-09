import { Button } from "@heroui/react";
import { useDroppable } from "@dnd-kit/core";

import { useBoardColumn } from "@/app/features/postulations/hooks/useBoardColumn";
import { STATUS, STATUS_STYLES } from "@/app/features/postulations/postulations.constants";

import KanbanCard from "@/app/features/postulations/components/kanban/KanbanCard";

import type { KanbanColumnProps } from "@/app/features/postulations/postulations.type";

export default function KanbanColumn({ status, filters, moving, register, cardHandlers }: KanbanColumnProps) {
    const { setNodeRef, isOver } = useDroppable({ id: status });
    const { items, total, error, loading, loadingMore, hasMore, loadMore } = useBoardColumn(status, filters, register);
    const styles = STATUS_STYLES[status];

    // Cards mid-move leave their old column and show up first in the new one
    const movingIn = Object.values(moving).filter((postulation) => postulation.status === status);
    const staying = items.filter((postulation) => !moving[postulation.id]);
    const cards = [...movingIn, ...staying];
    const count = total - (items.length - staying.length) + movingIn.length;

    return (
        <section
            ref={setNodeRef}
            aria-labelledby={`column-${status}`}
            aria-busy={loading || loadingMore}
            className={`flex w-72 shrink-0 flex-col gap-3 rounded-xl border p-3 transition-colors ${isOver ? "border-violet-500 bg-violet-500/5" : "border-nx-line bg-nx-subtle"}`}
        >
            <h3 id={`column-${status}`} className="flex items-center gap-2 text-sm font-medium">
                <span aria-hidden className={`size-2 rounded-full ${styles.dot}`} />
                {STATUS[status]}
                <span className="ml-auto tabular-nums text-xs text-nx-muted">{count}</span>
            </h3>

            {error && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error}</p>}

            <ul className="flex min-h-24 flex-col gap-3">
                {loading ? (
                    <li className="text-sm text-nx-muted">Cargando…</li>
                ) : (
                    cards.map((postulation) => (
                        <KanbanCard key={postulation.id} postulation={postulation} {...cardHandlers} />
                    ))
                )}
            </ul>

            {hasMore && (
                <Button
                    variant="secondary"
                    size="sm"
                    className="bg-nx-surface text-nx-text border rounded-md hover:bg-nx-hover"
                    isDisabled={loadingMore}
                    onPress={loadMore}
                >
                    {loadingMore ? "Cargando…" : `Cargar más (${total - items.length})`}
                </Button>
            )}
        </section>
    );
}
