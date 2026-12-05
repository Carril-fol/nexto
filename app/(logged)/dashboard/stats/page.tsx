"use client";

import StatsSection from "@/app/features/stats/components/StatsSection";

export default function Page() {
    return (
        <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-1">
                <h1 className="page-title">Estadísticas</h1>
                <p className="text-sm text-nx-muted">Cómo vienen tus postulaciones.</p>
            </div>

            <StatsSection />
        </div>
    );
}
