import { useState } from "react";
import useSWR from "swr";

import { Curriculum, getCurriculumDownloadUrl, getCurriculums } from "@/app/features/curriculums/curriculums.services";

export const useCurriculums = () => {
    const [deleting, setDeleting] = useState<Curriculum | null>(null);
    const [downloadError, setDownloadError] = useState<string | null>(null);

    const { data, error, isLoading, mutate } = useSWR("curriculums", getCurriculums, { revalidateOnFocus: false });

    const download = async (curriculum: Curriculum) => {
        setDownloadError(null);
        try {
            // The signed URL answers with Content-Disposition: attachment, so the page stays put
            window.location.href = await getCurriculumDownloadUrl(curriculum.id);
        } catch {
            setDownloadError(`No se pudo descargar "${curriculum.name}".`);
        }
    };

    return {
        curriculums: data ?? [],
        loading: isLoading,
        error: error ? "No se pudieron cargar los curriculums." : downloadError,
        reload: () => mutate(),
        download,
        deleting,
        setDeleting,
    };
};
