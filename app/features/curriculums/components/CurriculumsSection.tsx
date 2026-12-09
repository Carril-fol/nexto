"use client";

import { Button, Skeleton } from "@heroui/react";
import { Download, FileText, Trash2 } from "lucide-react";

import { useCurriculums } from "@/app/features/curriculums/hooks/useCurriculums";
import { formatDate } from "@/app/features/postulations/postulations.utils";

import UploadCurriculumForm from "@/app/features/curriculums/components/UploadCurriculumForm";
import DeleteCurriculumForm from "@/app/features/curriculums/components/DeleteCurriculumForm";

const actionClass = "bg-nx-surface text-nx-text border rounded-md hover:bg-nx-hover transition duration-120 ease-out";

export default function CurriculumsSection() {
    const { curriculums, loading, error, reload, download, deleting, setDeleting } = useCurriculums();

    return (
        <div className="flex flex-col gap-6">
            <header className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">Mis curriculums</h2>
                <UploadCurriculumForm onUploaded={reload} />
            </header>

            {error && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error}</p>}

            <ul aria-busy={loading} aria-label="Mis curriculums" className="flex flex-col gap-4">
                {loading ? (
                    [1, 2].map((i) => (
                        <li key={i} className="rounded-xl border border-nx-line bg-nx-surface p-4">
                            <Skeleton className="h-10 w-full rounded" />
                        </li>
                    ))
                ) : !curriculums.length ? (
                    <li className="py-4 text-sm text-nx-muted">Todavía no subiste ningún curriculum.</li>
                ) : (
                    curriculums.map((curriculum) => (
                        <li key={curriculum.id} className="flex items-center gap-4 rounded-xl border border-nx-line bg-nx-surface p-5 text-sm">
                            <FileText className="size-6 shrink-0 text-violet-700 dark:text-violet-400" aria-hidden="true" />

                            <div className="min-w-0 flex-1">
                                <p className="truncate font-medium">{curriculum.name}</p>
                                <p className="tabular-nums text-xs text-nx-muted">Subido: {formatDate(curriculum.created_at)}</p>
                            </div>

                            <div className="flex gap-2">
                                <Button isIconOnly aria-label={`Descargar ${curriculum.name}`} variant="secondary" className={actionClass} onPress={() => download(curriculum)}>
                                    <Download className="size-4" />
                                </Button>
                                <Button isIconOnly aria-label={`Borrar ${curriculum.name}`} variant="secondary" className={actionClass} onPress={() => setDeleting(curriculum)}>
                                    <Trash2 className="size-4" />
                                </Button>
                            </div>
                        </li>
                    ))
                )}
            </ul>

            {deleting && (
                <DeleteCurriculumForm
                    key={deleting.id}
                    curriculum={deleting}
                    onDeleted={reload}
                    onClose={() => setDeleting(null)}
                />
            )}
        </div>
    );
}
