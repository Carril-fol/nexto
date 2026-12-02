import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { AuthError, register } from "@/app/features/auth/auth.services";
import { RegisterSchema } from "@/app/features/auth/auth.schema";
import { useResendVerification } from "@/app/features/auth/hooks/useResendVerification";

export const useRegisterForm = () => {
    const form = useForm({
        resolver: zodResolver(RegisterSchema),
        defaultValues: {
            first_name: "",
            last_name: "",
            email: "",
            password: "",
            confirm_password: ""
        },
    });
    // Registering doesn't log in: the account needs its email verified first
    const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);
    const { resend, onResend } = useResendVerification();

    const onSubmit = form.handleSubmit(async (data) => {
        try {
            await register(data);
            setRegisteredEmail(data.email);
        } catch (err) {
            form.setError("root", { message: err instanceof AuthError ? err.message : "No se pudo crear la cuenta." });
        }
    });

    return {
        form,
        onSubmit,
        registeredEmail,
        resend,
        onResend: () => { if (registeredEmail) onResend(registeredEmail); },
    };
};
