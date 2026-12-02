import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { NO_CURRICULUM, Postulation, PostulationSchema } from "@/app/features/postulations/postulations.schema";
import { updatePostulations, PostulationError } from "@/app/features/postulations/postulations.services";
import { CurriculumError } from "@/app/features/curriculums/curriculums.services";
import { usePendingCurriculum } from "@/app/features/curriculums/hooks/usePendingCurriculum";

type Props = {
    postulation: Postulation;
    onUpdated: () => void;
    onClose: () => void;
}

export const useUpdateFormPostulation = ({ postulation, onUpdated, onClose }: Props) => {
    const form = useForm({
        resolver: zodResolver(PostulationSchema),
        defaultValues: { position: postulation.position ?? "", company: postulation.company ?? "", link: postulation.link ?? "", status: postulation.status, description: postulation.description ?? "", curriculum_id: postulation.curriculum_id ?? NO_CURRICULUM }
    });
    const { file, setFile, uploadPending } = usePendingCurriculum();

    const onSubmit = form.handleSubmit(async (data) => {
        try {
            const uploaded = await uploadPending();
            if (uploaded) form.setValue("curriculum_id", uploaded);
            await updatePostulations({ ...data, curriculum_id: uploaded ?? data.curriculum_id }, postulation.id);
            onUpdated();
            onClose();
        } catch (error) {
            const message = error instanceof PostulationError || error instanceof CurriculumError ? error.message : "No se pudo actualizar la postulación.";
            form.setError("root", { message });
        }
    })

    return { onSubmit, form, file, setFile }
}
