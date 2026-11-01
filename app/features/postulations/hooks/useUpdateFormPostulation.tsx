import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Postulation, PostulationSchema } from "@/app/features/postulations/postulations.schema";
import { updatePostulations, PostulationError } from "@/app/features/postulations/postulations.services";

type Props = {
    postulation: Postulation;
    onUpdated: () => void;
    onClose: () => void;
}

export const useUpdateFormPostulation = ({ postulation, onUpdated, onClose }: Props) => {
    const form = useForm({
        resolver: zodResolver(PostulationSchema),
        defaultValues: { position: postulation.position ?? "", company: postulation.company ?? "", link: postulation.link ?? "", status: postulation.status, description: postulation.description ?? "" }
    });

    const onSubmit = form.handleSubmit(async (data) => {
        try {
            await updatePostulations(data, postulation.id);
            onUpdated();
            onClose();
        } catch (error) {
            form.setError("root", { message: error instanceof PostulationError ? error.message : "No se pudo actualizar la postulación." });
        }
    })

    return { onSubmit, form }
}
