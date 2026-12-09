import { useCurriculums } from "@/app/features/curriculums/hooks/useCurriculums";

// Same SWR key as the curriculums page, so every row shares one request
export default function CurriculumLink({ id }: { id: string | null }) {
    const { curriculums, download, downloadError } = useCurriculums();

    const curriculum = id ? curriculums.find((c) => c.id === id) : undefined;
    if (!curriculum) return <span className="text-nx-muted">—</span>;

    const failed = Boolean(downloadError);

    return (
        <button
            type="button"
            onClick={() => download(curriculum)}
            title={failed ? "No se pudo descargar. Volvé a intentar." : `Descargar ${curriculum.name}`}
            className={`max-w-40 truncate underline-offset-4 hover:underline ${failed ? "text-red-700 dark:text-red-400" : "text-nx-muted"}`}
        >
            {curriculum.name} ↓
        </button>
    );
}
