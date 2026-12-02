"use client";

import SidebarLogged from "@/app/components/SidebarLogged";
import CurriculumsSection from "@/app/features/curriculums/components/CurriculumsSection";

export default function Page() {
    return (
        <div className="min-h-screen bg-nx-bg text-nx-text antialiased md:flex">
            <SidebarLogged />
            <main className="flex-1">
                <section className="flex flex-col justify-start items-start px-8 py-8">
                    <div className="flex w-full max-w-5xl flex-col gap-8">
                        <div className="flex flex-col gap-1">
                            <h1 className="text-4xl font-semibold tracking-tight">Curriculums</h1>
                            <p className="text-sm text-nx-muted">
                                Guardá las versiones de tu CV y descargalas cuando las necesites.
                            </p>
                        </div>

                        <CurriculumsSection />
                    </div>
                </section>
            </main>
        </div>
    );
}
