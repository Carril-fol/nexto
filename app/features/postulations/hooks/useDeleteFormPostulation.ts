import { useState } from "react";

import { deletePostulations } from "@/app/features/postulations/postulations.services";

import type { UseDeleteFormPostulationParams } from "@/app/features/postulations/postulations.type";
export const useDeleteFormPostulation = ({ id, onDeleted, onClose }: UseDeleteFormPostulationParams) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const onConfirm = async () => {
        if (isSubmitting) return;
        setError(null);
        setIsSubmitting(true);
        try {
            await deletePostulations(id);
            onClose();
            onDeleted();
        } catch {
            setError("No se pudo eliminar la postulación.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return { error, onConfirm, isSubmitting };
};
