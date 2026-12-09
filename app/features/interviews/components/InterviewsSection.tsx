"use client";

import { useState } from "react";
import { Button, Input } from "@heroui/react";
import { Plus } from "lucide-react";

import { useInterviews } from "@/app/features/interviews/hooks/useInterviews";
import InterviewRow from "@/app/features/interviews/components/InterviewRow";

// Lives inside the edit-postulation <Form>: no nested <form>, and Enter must not save the postulation
export default function InterviewsSection({ applicationId, title }: { applicationId: string; title: string }) {
    const { interviews, loading, saving, error, add, changeStatus, remove } = useInterviews(applicationId);
    const [when, setWhen] = useState("");

    const submit = async () => {
        if (when && (await add(when))) setWhen("");
    };

    return (
        <section className="flex flex-col gap-3">
            <h3 className="field-label">Entrevistas</h3>

            {error && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error}</p>}

            {loading ? (
                <p className="text-sm text-nx-muted">Cargando...</p>
            ) : !interviews.length ? (
                <p className="text-sm text-nx-muted">Todavía no agendaste entrevistas.</p>
            ) : (
                <ul className="flex flex-col gap-2">
                    {interviews.map((interview) => (
                        <InterviewRow
                            key={interview.id}
                            interview={interview}
                            eventTitle={title}
                            saving={saving}
                            onStatusChange={changeStatus}
                            onDelete={remove}
                        />
                    ))}
                </ul>
            )}

            <div className="flex items-center gap-2">
                <Input
                    type="datetime-local"
                    aria-label="Fecha y hora de la nueva entrevista"
                    value={when}
                    onChange={(e) => setWhen(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            e.preventDefault();
                            submit();
                        }
                    }}
                    className="flex-1"
                />
                <Button variant="secondary" className="btn-cancel" isDisabled={!when || saving} onPress={submit}>
                    <Plus className="size-4" />
                    Agregar
                </Button>
            </div>
        </section>
    );
}
