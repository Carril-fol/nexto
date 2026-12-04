"use client";

import CurriculumsSection from "@/app/features/curriculums/components/CurriculumsSection";

export default function Page() {
    return (
        <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-1">
                <h1 className="page-title">Curriculums</h1>
                <p className="text-sm text-nx-muted">
                    Guardá las versiones de tu CV y descargalas cuando las necesites.
                </p>
            </div>

            <CurriculumsSection />
        </div>
    );
}
