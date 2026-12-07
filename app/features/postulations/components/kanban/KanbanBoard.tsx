"use client";

import { useState } from "react";
import {
    DndContext,
    DragOverlay,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    type DragEndEvent,
} from "@dnd-kit/core";

import { BOARD_COLUMNS } from "@/app/features/postulations/postulations.constants";

import KanbanCard from "@/app/features/postulations/components/kanban/KanbanCard";
import KanbanColumn from "@/app/features/postulations/components/kanban/KanbanColumn";
import { announcements, screenReaderInstructions } from "@/app/features/postulations/components/kanban/kanban.a11y";

import type { Postulation } from "@/app/features/postulations/postulations.schema";
import type { BoardColumn, KanbanBoardProps } from "@/app/features/postulations/postulations.type";

export default function KanbanBoard({ filters, moving, register, onMove, onEdit, onDelete }: KanbanBoardProps) {
    const [active, setActive] = useState<Postulation | null>(null);
    const sensors = useSensors(
        // A few pixels of slack so a plain click on the handle doesn't start a drag
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
        useSensor(KeyboardSensor),
    );

    const handleDragEnd = ({ active, over }: DragEndEvent) => {
        setActive(null);
        const postulation = (active.data.current as { postulation: Postulation }).postulation;
        if (over) onMove(postulation, over.id as BoardColumn);
    };

    const cardHandlers = { onMove, onEdit, onDelete };

    return (
        <DndContext
            sensors={sensors}
            accessibility={{ announcements, screenReaderInstructions }}
            onDragStart={({ active }) => setActive((active.data.current as { postulation: Postulation }).postulation)}
            onDragEnd={handleDragEnd}
            onDragCancel={() => setActive(null)}
        >
            <div className="flex items-start gap-4 overflow-x-auto pb-2">
                {BOARD_COLUMNS.map((status) => (
                    <KanbanColumn
                        key={status}
                        status={status}
                        filters={filters}
                        moving={moving}
                        register={register}
                        cardHandlers={cardHandlers}
                    />
                ))}
            </div>

            <DragOverlay>
                {active && (
                    <ul className="w-72">
                        <KanbanCard postulation={active} overlay {...cardHandlers} />
                    </ul>
                )}
            </DragOverlay>
        </DndContext>
    );
}
