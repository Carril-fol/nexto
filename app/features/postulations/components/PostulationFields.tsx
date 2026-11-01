import { Control } from "react-hook-form";
import * as z from "zod";

import { FormTextField } from "@/app/components/FormTextField";
import { FormSelectField } from "@/app/components/FormSelectField";
import { STATUS } from "../postulations.constants";
import { CreatePostulationSchema, PostulationSchema } from "../postulations.schema";

type Props = {
    control: Control<z.input<typeof PostulationSchema>, unknown, CreatePostulationSchema>;
};

const STATUS_OPTIONS = Object.entries(STATUS).map(([id, [label]]) => ({ id, label }));

export default function PostulationFields({ control }: Props) {
    return (
        <>
            <FormTextField control={control} name="position" label="Puesto" placeholder="Frontend Developer" />
            <FormTextField control={control} name="company" label="Empresa" placeholder="Acme Inc." />
            <FormTextField control={control} name="link" label="Link" type="url" placeholder="https://..." />
            <FormTextField control={control} name="description" label="Descripción (opcional)" placeholder="Notas sobre la postulación..." multiline />
            <FormSelectField control={control} name="status" label="Estado" options={STATUS_OPTIONS} placeholder="Seleccioná un estado" />
        </>
    );
}
