// "10 dic 2026, 15:00" in the user's own timezone
export const formatDateTime = (date: string) =>
    new Date(date)
        .toLocaleString("es-AR", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
        .replaceAll(" de ", " ");

// Google Calendar's "add event" page, prefilled; no API or permissions. 1 hour: interviews have no duration
const ONE_HOUR = 60 * 60 * 1000;
const calendarDate = (date: Date) => date.toISOString().replace(/[-:]|\.\d{3}/g, ""); // 20261210T180000Z

export const googleCalendarUrl = (title: string, scheduledAt: string) => {
    const start = new Date(scheduledAt);
    const params = new URLSearchParams({
        action: "TEMPLATE",
        text: `Entrevista: ${title}`,
        dates: `${calendarDate(start)}/${calendarDate(new Date(start.getTime() + ONE_HOUR))}`,
        details: "Agendada desde Nexto.",
    });
    return `https://calendar.google.com/calendar/render?${params}`;
};
