import { useState } from "react";

import { AuthError, requestVerifyEmail } from "@/app/features/auth/auth.services";

type ResendState = { status: "idle" | "sending" | "sent" } | { status: "error"; message: string };

export const useResendVerification = () => {
    const [resend, setResend] = useState<ResendState>({ status: "idle" });

    const onResend = async (email: string) => {
        if (resend.status === "sending") return;
        setResend({ status: "sending" });
        try {
            await requestVerifyEmail(email);
            setResend({ status: "sent" });
        } catch (err) {
            setResend({ status: "error", message: err instanceof AuthError ? err.message : "No se pudo enviar el mail." });
        }
    };

    return { resend, onResend, resetResend: () => setResend({ status: "idle" }) };
};
