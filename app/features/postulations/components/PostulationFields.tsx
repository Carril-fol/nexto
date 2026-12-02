import { Control } from "react-hook-form";
import * as z from "zod";

import { FormTextField } from "@/app/components/FormTextField";
import { FormSelectField } from "@/app/components/FormSelectField";
import { STATUS } from "../postulations.constants";
import { CreatePostulationSchema, NO_CURRICULUM, PostulationSchema } from "../postulations.schema";
import { useCurriculums } from "@/app/features/curriculums/hooks/useCurriculums";
import CurriculumDropzone from "@/app/features/curriculums/components/CurriculumDropzone";

type Props = {
    control: Control<z.input<typeof PostulationSchema>, unknown, CreatePostulationSchema>;
    file: File | null;
    onFileChange: (file: File | null) => void;
};

// "deleted" no es elegible en el formulario: PostulationSchema no lo acepta
const STATUS_OPTIONS = Object.entries(STATUS)
    .filter(([id]) => id !== "deleted")
    .map(([id, label]) => ({ id, label }));

export default function PostulationFields({ control, file, onFileChange }: Props) {
    const { curriculums } = useCurriculums();
    const curriculumOptions = [
        { id: NO_CURRICULUM, label: "Sin curriculum" },
        ...curriculums.map(({ id, name }) => ({ id, label: name })),
    ];

    return (
        <>
            <FormTextField control={control} name="position" label="Puesto" placeholder="Frontend Developer" />
            <FormTextField control={control} name="company" label="Empresa" placeholder="Acme Inc." />
            <FormTextField control={control} name="link" label="Link" type="url" placeholder="https://..." />
            <FormTextField control={control} name="description" label="Descripción (opcional)" placeholder="Notas sobre la postulación..." multiline />
            <FormSelectField control={control} name="status" label="Estado" options={STATUS_OPTIONS} placeholder="Seleccioná un estado" />
            {!file && (
                <FormSelectField control={control} name="curriculum_id" label="Curriculum (opcional)" options={curriculumOptions} />
            )}
            <div className="flex flex-col gap-1.5">
                {!file && <span className="text-[13px] text-gray-500">o subí uno nuevo</span>}
                {file && <span className="text-[13px] font-medium text-gray-900">Curriculum</span>}
                <CurriculumDropzone
                    file={file}
                    onChange={onFileChange}
                    hint="Se va a subir a tus curriculums y vincular a esta postulación al guardar."
                />
            </div>
        </>
    );
}
