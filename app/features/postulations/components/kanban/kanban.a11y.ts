import type { Announcements } from "@dnd-kit/core";

import { STATUS } from "@/app/features/postulations/postulations.constants";

import type { Postulation } from "@/app/features/postulations/postulations.schema";
import type { PostulationStatus } from "@/app/features/postulations/postulations.type";

const columnName = (id: unknown) => STATUS[id as PostulationStatus] ?? "ninguna columna";

const positionOf = (data: unknown) => (data as { postulation?: Postulation } | undefined)?.postulation?.position ?? "";

// What screen readers hear while dragging with the keyboard
export const announcements: Announcements = {
    onDragStart: ({ active }) => `Moviendo ${positionOf(active.data.current)}.`,
    onDragOver: ({ active, over }) => `${positionOf(active.data.current)} sobre ${columnName(over?.id)}.`,
    onDragEnd: ({ active, over }) =>
        over ? `${positionOf(active.data.current)} movida a ${columnName(over.id)}.` : "Movimiento cancelado.",
    onDragCancel: ({ active }) => `Movimiento de ${positionOf(active.data.current)} cancelado.`,
};

export const screenReaderInstructions = {
    draggable:
        "Para mover la postulación, presioná espacio, usá las flechas para cambiar de columna y espacio otra vez para soltarla. Escape cancela.",
};
