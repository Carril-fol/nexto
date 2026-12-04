import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { AuthError, ResetTokenError, resetPassword } from "@/app/features/auth/auth.services";
import { ResetPasswordSchema } from "@/app/features/auth/auth.schema";

export const useResetPasswordForm = () => {
    const form = useForm({
        resolver: zodResolver(ResetPasswordSchema),
        defaultValues: { password: "", confirm_password: "" },
    });
    const [done, setDone] = useState(false);
    // A bad or expired link can't be fixed by retyping: the UI offers to ask for a new one
    const [badLink, setBadLink] = useState(false);

    const onSubmit = form.handleSubmit(async (data) => {
        // Token from the email link: FRONTEND_URL/reset-password?token=...
        const token = new URLSearchParams(window.location.search).get("token");
        if (!token) {
            setBadLink(true);
            form.setError("root", { message: "Al link le falta el código. Abrilo de nuevo desde el mail o pedí uno nuevo." });
            return;
        }
        try {
            await resetPassword({ token, password: data.password });
            setDone(true);
        } catch (err) {
            setBadLink(err instanceof ResetTokenError);
            form.setError("root", { message: err instanceof AuthError ? err.message : "No se pudo cambiar la contraseña." });
        }
    });

    return { form, onSubmit, done, badLink };
};
