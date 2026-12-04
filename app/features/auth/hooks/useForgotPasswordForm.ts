import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { AuthError, forgotPassword } from "@/app/features/auth/auth.services";
import { ForgotPasswordSchema } from "@/app/features/auth/auth.schema";

export const useForgotPasswordForm = () => {
    const form = useForm({
        resolver: zodResolver(ForgotPasswordSchema),
        defaultValues: { email: "" },
    });
    const [sentTo, setSentTo] = useState<string | null>(null);

    const onSubmit = form.handleSubmit(async (data) => {
        try {
            await forgotPassword(data.email);
            setSentTo(data.email);
        } catch (err) {
            form.setError("root", { message: err instanceof AuthError ? err.message : "No se pudo enviar el mail." });
        }
    });

    return { form, onSubmit, sentTo };
};
