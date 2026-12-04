"use client";

import InterviewsPageSection from "@/app/features/interviews/components/InterviewsPageSection";

export default function Page() {
    return (
        <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-1">
                <h1 className="page-title">Entrevistas</h1>
                <p className="text-sm text-nx-muted">
                    Todas tus entrevistas. Para agendar una nueva, editá la postulación.
                </p>
            </div>

            <InterviewsPageSection />
        </div>
    );
}
