import { useDraggable } from "@dnd-kit/core";
import { GripVertical } from "lucide-react";

import PriorityChip from "@/app/features/postulations/components/postulations/PriorityChip";
import { ActionsList, OfferLink } from "@/app/features/postulations/components/postulations/PostulationTable";
import KanbanMoveMenu from "@/app/features/postulations/components/kanban/KanbanMoveMenu";

import type { KanbanCardProps } from "@/app/features/postulations/postulations.type";

export default function KanbanCard({ postulation, onMove, onEdit, onDelete, overlay = false }: KanbanCardProps) {
    const { setNodeRef, setActivatorNodeRef, listeners, attributes, isDragging } = useDraggable({
        id: postulation.id,
        data: { postulation },
        disabled: overlay,
    });

    return (
        <li
            ref={overlay ? undefined : setNodeRef}
            className={`flex flex-col gap-3 rounded-xl border border-nx-line bg-nx-surface p-3 text-sm ${isDragging ? "opacity-40" : ""} ${overlay ? "shadow-lg" : ""}`}
        >
            <div className="flex items-start gap-2">
                <button
                    ref={overlay ? undefined : setActivatorNodeRef}
                    type="button"
                    aria-label={`Arrastrar ${postulation.position}`}
                    className="mt-0.5 cursor-grab rounded text-nx-muted hover:text-nx-text focus-visible:outline-2 focus-visible:outline-violet-500 active:cursor-grabbing"
                    {...(overlay ? {} : { ...listeners, ...attributes })}
                >
                    <GripVertical aria-hidden className="size-4" />
                </button>
                <div className="min-w-0 flex-1">
                    <p className="font-medium break-words">{postulation.position}</p>
                    <p className="text-nx-muted break-words">{postulation.company}</p>
                </div>
                <PriorityChip priority={postulation.priority} />
            </div>

            <div className="flex items-center justify-between gap-2">
                <OfferLink href={postulation.link} />
                <div className="flex gap-2">
                    <KanbanMoveMenu postulation={postulation} onMove={onMove} />
                    <ActionsList postulation={postulation} onEdit={onEdit} onDelete={onDelete} />
                </div>
            </div>
        </li>
    );
}
