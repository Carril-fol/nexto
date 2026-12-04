export const formatDate = (date?: string) =>
    date
        ? new Date(date).toLocaleDateString("es-AR", {
            day: "numeric",
            month: "short",
            year: "numeric",
        }).replaceAll(" de ", " ") // "1 de nov de 2026" -> "1 nov 2026"
        : "—";
