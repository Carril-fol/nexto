import type { Curriculum } from "@/app/features/curriculums/curriculums.services";

export type UploadCurriculumParams = {
    file: File;
    name: string;
};

export type CurriculumDropzoneProps = {
    file: File | null;
    onChange: (file: File | null) => void;
    hint?: string;
};

export type DeleteCurriculumFormProps = {
    curriculum: Curriculum;
    onDeleted: () => void;
    onClose: () => void;
};
