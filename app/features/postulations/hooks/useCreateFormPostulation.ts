import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { PostulationSchema } from "@/app/features/postulations/postulations.schema";
import { NO_CURRICULUM, NO_MODALITY, NO_PRIORITY } from "@/app/features/postulations/postulations.constants";
import { createPostulation, PostulationError } from "@/app/features/postulations/postulations.services"
import { CurriculumError } from "@/app/features/curriculums/curriculums.services";
import { usePendingCurriculum } from "@/app/features/curriculums/hooks/usePendingCurriculum";

export const useCreateFormPostulation = (onCreated: () => void) => {
    const form = useForm({
        resolver: zodResolver(PostulationSchema),
        defaultValues: { position: "", company: "", link: "", status: "applied", description: "", salary: "", modality: NO_MODALITY, priority: NO_PRIORITY, source: "", recruiter: "", curriculum_id: NO_CURRICULUM }
    });
    const { file, setFile, uploadPending } = usePendingCurriculum();

    const onSubmit = form.handleSubmit(async (data) => {
        try {
            const uploaded = await uploadPending();
            if (uploaded) form.setValue("curriculum_id", uploaded);
            await createPostulation({ ...data, curriculum_id: uploaded ?? data.curriculum_id });
            form.reset();
            onCreated();
        } catch (error) {
            const message = error instanceof PostulationError || error instanceof CurriculumError ? error.message : "No se pudo crear la postulación.";
            form.setError("root", { message });
        }
    })

    return { onSubmit, form, file, setFile }
}
