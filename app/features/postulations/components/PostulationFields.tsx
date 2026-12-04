import { FormTextField } from "@/app/components/FormTextField";
import { FormSelectField } from "@/app/components/FormSelectField";
import { MODALITY_OPTIONS, NO_CURRICULUM, PRIORITY_OPTIONS, STATUS_OPTIONS } from "@/app/features/postulations/postulations.constants";
import { useCurriculums } from "@/app/features/curriculums/hooks/useCurriculums";
import CurriculumDropzone from "@/app/features/curriculums/components/CurriculumDropzone";

import type { PostulationFieldsProps } from "@/app/features/postulations/postulations.type";
export default function PostulationFields({ control, file, onFileChange }: PostulationFieldsProps) {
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
            <FormSelectField control={control} name="priority" label="Prioridad (opcional)" options={PRIORITY_OPTIONS} />
            <FormTextField control={control} name="salary" label="Salario (opcional)" placeholder="USD 2000 - 2500" />
            <FormSelectField control={control} name="modality" label="Modalidad (opcional)" options={MODALITY_OPTIONS} />
            <FormTextField control={control} name="source" label="Fuente (opcional)" placeholder="LinkedIn, referido..." />
            <FormTextField control={control} name="recruiter" label="Recruiter (opcional)" placeholder="Nombre o contacto" />
            {!file && (
                <FormSelectField control={control} name="curriculum_id" label="Curriculum (opcional)" options={curriculumOptions} />
            )}
            <div className="flex flex-col gap-1.5">
                {!file && <span className="text-[13px] text-gray-500">o subí uno nuevo</span>}
                {file && <span className="field-label">Curriculum</span>}
                <CurriculumDropzone
                    file={file}
                    onChange={onFileChange}
                    hint="Se va a subir a tus curriculums y vincular a esta postulación al guardar."
                />
            </div>
        </>
    );
}
