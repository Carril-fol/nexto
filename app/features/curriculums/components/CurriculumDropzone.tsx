"use client";

import { useId, useState, type DragEvent } from "react";
import { FileText, Upload, X } from "lucide-react";

import { validateCurriculumFile } from "@/app/features/curriculums/curriculums.services";

import type { CurriculumDropzoneProps } from "@/app/features/curriculums/curriculums.type";
const formatSize = (bytes: number) =>
    bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

export default function CurriculumDropzone({ file, onChange, hint }: CurriculumDropzoneProps) {
    const inputId = useId();
    const [isDragging, setIsDragging] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const pick = (selected: File | undefined) => {
        if (!selected) return;
        const problem = validateCurriculumFile(selected);
        setError(problem);
        if (!problem) onChange(selected);
    };

    const onDrop = (e: DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        setIsDragging(false);
        pick(e.dataTransfer.files[0]);
    };

    if (file) {
        return (
            <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-3 rounded-lg border border-violet-200 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/40 px-4 py-3">
                    <FileText className="size-6 shrink-0 text-violet-700 dark:text-violet-400" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-nx-text">{file.name}</p>
                        <p className="text-xs text-nx-muted">{formatSize(file.size)}</p>
                    </div>
                    <button
                        type="button"
                        aria-label={`Quitar ${file.name}`}
                        onClick={() => onChange(null)}
                        className="rounded-md p-1 text-nx-muted hover:bg-violet-100 dark:hover:bg-violet-900/40 hover:text-nx-text"
                    >
                        <X className="size-4" />
                    </button>
                </div>
                {hint && <p className="text-xs text-nx-muted">{hint}</p>}
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-1.5">
            <label
                htmlFor={inputId}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={onDrop}
                className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-4 py-8 text-center transition-colors focus-within:ring-2 focus-within:ring-violet-500 ${isDragging ? "border-violet-500 bg-violet-50 dark:bg-violet-950/40" : "border-nx-line hover:border-violet-400 hover:bg-nx-hover"}`}
            >
                <span className="flex size-12 items-center justify-center rounded-full bg-violet-100 dark:bg-violet-900/40">
                    <Upload className="size-6 text-violet-700 dark:text-violet-400" aria-hidden="true" />
                </span>
                <span className="text-sm text-nx-text">
                    <span className="font-medium text-violet-700 dark:text-violet-400">Hacé clic para subir</span> o arrastrá tu CV acá
                </span>
                <span className="text-xs text-nx-muted">PDF, máx. 5 MB</span>
                <input
                    id={inputId}
                    type="file"
                    accept="application/pdf"
                    className="sr-only"
                    // Reset so picking the same file again after removing it still fires onChange
                    onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }}
                />
            </label>
            {error && <p role="alert" className="text-xs text-red-700 dark:text-red-400">{error}</p>}
        </div>
    );
}
