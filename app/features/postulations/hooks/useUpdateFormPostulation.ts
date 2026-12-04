import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { PostulationSchema } from "@/app/features/postulations/postulations.schema";
import { NO_CURRICULUM, NO_MODALITY, NO_PRIORITY } from "@/app/features/postulations/postulations.constants";
import { updatePostulations, PostulationError } from "@/app/features/postulations/postulations.services";
import { CurriculumError } from "@/app/features/curriculums/curriculums.services";
import { usePendingCurriculum } from "@/app/features/curriculums/hooks/usePendingCurriculum";

import type { UseUpdateFormPostulationParams } from "@/app/features/postulations/postulations.type";
export const useUpdateFormPostulation = ({ postulation, onUpdated, onClose }: UseUpdateFormPostulationParams) => {
    const form = useForm({
        resolver: zodResolver(PostulationSchema),
        defaultValues: { position: postulation.position ?? "", company: postulation.company ?? "", link: postulation.link ?? "", status: postulation.status, description: postulation.description ?? "", salary: postulation.salary ?? "", modality: postulation.modality ?? NO_MODALITY, priority: postulation.priority ?? NO_PRIORITY, source: postulation.source ?? "", recruiter: postulation.recruiter ?? "", curriculum_id: postulation.curriculum_id ?? NO_CURRICULUM }
    });
    const { file, setFile, uploadPending } = usePendingCurriculum();

    const onSubmit = form.handleSubmit(async (data) => {
        try {
            const uploaded = await uploadPending();
            if (uploaded) form.setValue("curriculum_id", uploaded);
            await updatePostulations({ id: postulation.id, data: { ...data, curriculum_id: uploaded ?? data.curriculum_id } });
            onUpdated();
            onClose();
        } catch (error) {
            const message = error instanceof PostulationError || error instanceof CurriculumError ? error.message : "No se pudo actualizar la postulación.";
            form.setError("root", { message });
        }
    })

    return { onSubmit, form, file, setFile }
}
