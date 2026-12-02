import { useState } from "react";
import useSWR from "swr";

import { getCurriculumDownloadUrl, getCurriculums } from "@/app/features/curriculums/curriculums.services";

// Same SWR key as useCurriculums, so every row shares one request
export default function CurriculumLink({ id }: { id: string | null }) {
    const { data } = useSWR("curriculums", getCurriculums, { revalidateOnFocus: false });
    const [failed, setFailed] = useState(false);

    const curriculum = id ? data?.find((c) => c.id === id) : undefined;
    if (!curriculum) return <span className="text-nx-muted">—</span>;

    const download = async () => {
        setFailed(false);
        try {
            window.location.href = await getCurriculumDownloadUrl(curriculum.id);
        } catch {
            setFailed(true);
        }
    };

    return (
        <button
            type="button"
            onClick={download}
            title={failed ? "No se pudo descargar. Volvé a intentar." : `Descargar ${curriculum.name}`}
            className={`max-w-40 truncate underline-offset-4 hover:underline ${failed ? "text-red-600" : "text-nx-muted"}`}
        >
            {curriculum.name} ↓
        </button>
    );
}
