import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { PostulationSchema } from "@/app/features/postulations/postulations.schema";
import { createPostulation, PostulationError } from "@/app/features/postulations/postulations.services"

export const useCreateFormPostulation = (onCreated: () => void) => {
    const form = useForm({
        resolver: zodResolver(PostulationSchema),
        defaultValues: { position: "", company: "", link: "", status: "applied", description: "" }
    });

    const onSubmit = form.handleSubmit(async (data) => {
        try {
            await createPostulation(data);
            form.reset();
            onCreated();
        } catch (error) {
            form.setError("root", { message: error instanceof PostulationError ? error.message : "No se pudo crear la postulación." });
        }
    })

    return { onSubmit, form }
}
