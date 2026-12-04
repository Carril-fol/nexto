export const INTERVIEW_PREFIX = "/interviews/api/v1";

export const INTERVIEW_STATUS = {
    scheduled: "Programada",
    completed: "Realizada",
    cancelled: "Cancelada",
} as const;

export const INTERVIEW_STATUS_OPTIONS = Object.entries(INTERVIEW_STATUS).map(([id, label]) => ({
    id: id as keyof typeof INTERVIEW_STATUS,
    label,
}));
