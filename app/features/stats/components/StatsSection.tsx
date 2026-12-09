"use client";

import { Card, Skeleton } from "@heroui/react";

import PostulationCounts from "@/app/features/postulations/components/postulations/PostulationCounts";
import { useStats } from "@/app/features/stats/hooks/useStats";

// "2026-12-07" -> "07/12", without going through Date (no timezone shift)
const shortDate = (isoDate: string) => isoDate.split("-").reverse().slice(0, 2).join("/");

function Metric({ label, value, hint }: { label: string; value: string | undefined; hint: string }) {
    return (
        <Card className="flex flex-col gap-2 rounded-xl border border-nx-line bg-nx-surface p-6 shadow-none">
            <span className="text-xs text-nx-muted">{label}</span>
            {value === undefined ? <Skeleton className="h-8 w-16 rounded" /> : <span className="text-2xl tabular-nums">{value}</span>}
            <span className="text-xs text-nx-muted">{hint}</span>
        </Card>
    );
}

export default function StatsSection() {
    const { stats, error } = useStats();
    const max = Math.max(1, ...(stats?.weekly.map((week) => week.count) ?? []));

    return (
        <div className="flex flex-col gap-10">
            {error && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error}</p>}

            <div className="grid gap-5 sm:grid-cols-3">
                <Metric label="Postulaciones" value={stats && String(stats.total)} hint="Sin contar las eliminadas" />
                <Metric
                    label="Tasa de respuesta"
                    value={stats && `${Math.round(stats.response_rate * 100)}%`}
                    hint={stats ? `${stats.responded} con entrevista, oferta o rechazo` : "Con entrevista, oferta o rechazo"}
                />
                <Metric
                    label="Tiempo hasta la primera respuesta"
                    value={stats && (stats.avg_days_to_response === null ? "—" : `${stats.avg_days_to_response} días`)}
                    hint="Promedio desde que te postulaste"
                />
            </div>

            <section className="flex flex-col gap-4">
                <h2 className="text-lg font-semibold">Postulaciones por semana</h2>
                <div className="rounded-xl border border-nx-line bg-nx-surface p-6">
                    {!stats ? (
                        <Skeleton className="h-40 w-full rounded" />
                    ) : (
                        <ol aria-label="Postulaciones por semana, de la más antigua a la actual" className="flex h-48 items-end gap-3">
                            {stats.weekly.map((week) => (
                                <li key={week.week_start} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                                    {/* Read as one sentence; the visual parts are hidden from screen readers */}
                                    <span className="sr-only">
                                        Semana del {shortDate(week.week_start)}: {week.count} {week.count === 1 ? "postulación" : "postulaciones"}
                                    </span>
                                    <span aria-hidden className="text-xs tabular-nums text-nx-muted">{week.count}</span>
                                    <span
                                        aria-hidden
                                        className="w-full max-w-10 rounded-t bg-violet-600"
                                        style={{ height: `${(week.count / max) * 100}%`, minHeight: week.count ? 4 : 1 }}
                                    />
                                    <span aria-hidden className="text-xs tabular-nums text-nx-muted">
                                        {shortDate(week.week_start)}
                                    </span>
                                </li>
                            ))}
                        </ol>
                    )}
                </div>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-lg font-semibold">Dónde están tus postulaciones</h2>
                <PostulationCounts />
            </section>
        </div>
    );
}
