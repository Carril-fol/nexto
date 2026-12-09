"use client";

import { Skeleton } from "@heroui/react";

import { useAllInterviews } from "@/app/features/interviews/hooks/useInterviews";
import InterviewRow from "@/app/features/interviews/components/InterviewRow";

import type { InterviewWithApplication } from "@/app/features/interviews/interviews.services";

const subtitle = (interview: InterviewWithApplication) =>
    [interview.position, interview.company].filter(Boolean).join(" · ");

export default function InterviewsPageSection() {
    const { upcoming, past, loading, saving, error, changeStatus, remove } = useAllInterviews();

    const groups = [
        { title: "Próximas", items: upcoming, empty: "No tenés entrevistas próximas." },
        { title: "Anteriores", items: past, empty: "Todavía no tuviste entrevistas." },
    ];

    return (
        <div className="flex flex-col gap-10">
            {error && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error}</p>}

            {groups.map((group) => (
                <section key={group.title} className="flex flex-col gap-4">
                    <h2 className="text-lg font-semibold">{group.title}</h2>
                    <ul aria-busy={loading} aria-label={`Entrevistas ${group.title.toLowerCase()}`} className="flex flex-col gap-3">
                        {loading ? (
                            <li><Skeleton className="h-12 w-full rounded-lg" /></li>
                        ) : !group.items.length ? (
                            <li className="text-sm text-nx-muted">{group.empty}</li>
                        ) : (
                            group.items.map((interview) => (
                                <InterviewRow
                                    key={interview.id}
                                    interview={interview}
                                    subtitle={subtitle(interview)}
                                    eventTitle={subtitle(interview)}
                                    saving={saving}
                                    onStatusChange={changeStatus}
                                    onDelete={remove}
                                />
                            ))
                        )}
                    </ul>
                </section>
            ))}
        </div>
    );
}
