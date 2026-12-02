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
    "Link",
    "CV",
    "Actualización",
    "Acciones",
];