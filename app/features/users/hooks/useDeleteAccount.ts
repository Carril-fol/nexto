import { useState } from "react";
import { useRouter } from "next/navigation";

import { deleteAccount } from "@/app/features/users/users.services";

export const useDeleteAccount = () => {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const onConfirm = async () => {
        if (isSubmitting) return;
        setError(null);
        setIsSubmitting(true);
        try {
            await deleteAccount();
            router.replace("/");
        } catch {
            setError("No se pudo eliminar la cuenta. Volvé a intentar en unos minutos.");
            setIsSubmitting(false);
        }
    };

    return { error, onConfirm, isSubmitting };
};
