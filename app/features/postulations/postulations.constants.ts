import type { BoardColumn } from "@/app/features/postulations/postulations.type";

export const POSTULATION_PREFIX = "/applications/api/v1";

export const PAGE_SIZE = 20;

// Select option for "no CV"; the API expects null
export const NO_CURRICULUM = "none";

// Select option for "no modality"; the API expects null
export const NO_MODALITY = "none";

export const MODALITY_OPTIONS = [
    { id: NO_MODALITY, label: "Sin especificar" },
    { id: "remote", label: "Remoto" },
    { id: "hybrid", label: "Híbrido" },
    { id: "onsite", label: "Presencial" },
];

// Select option for "no priority"; the API expects null
export const NO_PRIORITY = "none";

export const PRIORITY_OPTIONS = [
    { id: NO_PRIORITY, label: "Sin prioridad" },
    { id: "favorite", label: "Favorita" },
    { id: "high", label: "Alta" },
    { id: "medium", label: "Media" },
    { id: "low", label: "Baja" },
];

export const PRIORITY_STYLES = {
    favorite: "bg-yellow-500/15 text-yellow-800 dark:text-yellow-300",
    high: "bg-red-600/10 text-red-700 dark:text-red-400",
    medium: "bg-orange-500/10 text-orange-700 dark:text-orange-400",
    low: "bg-neutral-500/10 text-neutral-600 dark:text-neutral-300",
};

export const STATUS = {
    applied: "Aplicado",
    interview: "Entrevista",
    offer: "Oferta",
    rejected: "Rechazado",
    withdrawn: "Retirado",
    deleted: "Eliminado",
} as const;

export const STATUS_KEYS = Object.keys(STATUS) as (keyof typeof STATUS)[];

export const COLUMNS = [
    "Posición",
    "Estado",
    "Prioridad",
    "Modalidad",
    "Salario",
    "Fuente",
    "Recruiter",
    "Enlace",
    "CV",
    "Actualización",
    "Acciones",
];

// "deleted" no es elegible en el formulario: PostulationSchema no lo acepta
export const STATUS_OPTIONS = Object.entries(STATUS)
    .filter(([id]) => id !== "deleted")
    .map(([id, label]) => ({ id, label }));

// Kanban columns, in pipeline order
export const BOARD_COLUMNS = STATUS_OPTIONS.map(({ id }) => id as BoardColumn);

// List filters; the API's sort values ("newest" is its default)
export const ALL_STATUS = "all";

export const STATUS_FILTER_OPTIONS = [{ id: ALL_STATUS, label: "Todos los estados" }, ...STATUS_OPTIONS];

export const PRIORITY_FILTER_OPTIONS = [
    { id: ALL_STATUS, label: "Todas las prioridades" },
    ...PRIORITY_OPTIONS.filter((option) => option.id !== NO_PRIORITY),
];

export const SORT_OPTIONS = [
    { id: "newest", label: "Más recientes" },
    { id: "oldest", label: "Más antiguas" },
    { id: "updated", label: "Última actualización" },
    { id: "company", label: "Empresa (A-Z)" },
    { id: "status", label: "Estado" },
    { id: "priority", label: "Prioridad" },
] as const;

export const STATUS_STYLES = {
    applied: { chip: "bg-blue-600/10", text: "text-blue-700 dark:text-blue-400", dot: "bg-blue-600" },
    interview: { chip: "bg-amber-600/10", text: "text-amber-700 dark:text-amber-400", dot: "bg-amber-600" },
    offer: { chip: "bg-green-600/10", text: "text-green-800 dark:text-green-400", dot: "bg-green-600" },
    rejected: { chip: "bg-red-600/10", text: "text-red-700 dark:text-red-400", dot: "bg-red-600" },
    withdrawn: { chip: "bg-neutral-500/10", text: "text-neutral-600 dark:text-neutral-300", dot: "bg-neutral-500" },
    deleted: { chip: "bg-neutral-400/10", text: "text-neutral-600 dark:text-neutral-400", dot: "bg-neutral-400" },
};
