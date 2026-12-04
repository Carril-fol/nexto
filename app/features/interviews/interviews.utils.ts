// "10 dic 2026, 15:00" in the user's own timezone
export const formatDateTime = (date: string) =>
    new Date(date)
        .toLocaleString("es-AR", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
        .replaceAll(" de ", " ");
