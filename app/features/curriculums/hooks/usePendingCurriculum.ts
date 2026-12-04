import { useState } from "react";
import { mutate } from "swr";

import { curriculumNameFromFile, uploadCurriculum } from "@/app/features/curriculums/curriculums.services";

// A CV picked inside another form, uploaded only when that form is submitted
export const usePendingCurriculum = () => {
    const [file, setFile] = useState<File | null>(null);

    const uploadPending = async (): Promise<string | null> => {
        if (!file) return null;
        const id = await uploadCurriculum({ file, name: curriculumNameFromFile(file) });
        // Clear it so a retry after a later failure doesn't upload it twice
        setFile(null);
        mutate("curriculums");
        return id;
    };

    return { file, setFile, uploadPending };
};
