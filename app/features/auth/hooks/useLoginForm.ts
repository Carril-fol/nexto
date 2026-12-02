import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useRouter } from "next/navigation";
import { AuthError, UnverifiedEmailError, login } from "@/app/features/auth/auth.services";
import { useResendVerification } from "@/app/features/auth/hooks/useResendVerification";
import { LoginSchema } from "../auth.schema";

export const useLoginForm = () => {
    const router = useRouter();
    const form = useForm({
        resolver: zodResolver(LoginSchema),
        defaultValues: { email: "", password: "" }
    })
    // Email of the last login rejected as unverified; shows the "resend" button
    const [unverifiedEmail, setUnverifiedEmail] = useState<string | null>(null);
    const { resend, onResend, resetResend } = useResendVerification();

    const onSubmit = form.handleSubmit(async (data) => {
        setUnverifiedEmail(null);
        resetResend();
        try {
            await login(data);
            router.push("/dashboard");
        } catch (err) {
            if (err instanceof UnverifiedEmailError) setUnverifiedEmail(data.email);
            form.setError("root", { message: err instanceof AuthError ? err.message : "Credenciales invalidas." });
        }
    });

    return {
        form,
        onSubmit,
        unverifiedEmail,
        resend,
        onResend: () => { if (unverifiedEmail) onResend(unverifiedEmail); },
    }
}
