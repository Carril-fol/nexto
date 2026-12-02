export const formatDate = (date?: string) =>
    date
        ? new Date(date).toLocaleDateString("es-AR", {
            day: "numeric",
            month: "short",
        })
        : "—";
