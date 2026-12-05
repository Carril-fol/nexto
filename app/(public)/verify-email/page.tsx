"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import NavbarUnlogged from "@/app/components/NavbarUnlogged";
import { AuthError, verifyEmail } from "@/app/features/auth/auth.services";

type State = { status: "verifying" | "verified" } | { status: "error"; message: string };

// Target of the link in the verification email: FRONTEND_URL/verify-email?token=...
export default function Page() {
    const [state, setState] = useState<State>({ status: "verifying" });
    // StrictMode runs effects twice in dev; verify only once
    const started = useRef(false);

    useEffect(() => {
        if (started.current) return;
        started.current = true;

        const token = new URLSearchParams(window.location.search).get("token");
        const verification = token
            ? verifyEmail(token)
            : Promise.reject(new AuthError("Al link le falta el código de verificación. Abrilo de nuevo desde el mail."));
        verification
            .then(() => setState({ status: "verified" }))
            .catch((err) => setState({ status: "error", message: err instanceof AuthError ? err.message : "No se pudo verificar tu email." }));
    }, []);

    return (
        <>
            <NavbarUnlogged />
            <main className="auth-shell">
                <div className="auth-card text-center">
                    {state.status === "verifying" && <p className="text-sm text-nx-muted">Verificando tu email…</p>}
                    {state.status === "verified" && (
                        <>
                            <h1 className="auth-title">¡Email verificado!</h1>
                            <p className="mt-1.5 text-sm text-nx-muted">Ya podés iniciar sesión con tu cuenta.</p>
                        </>
                    )}
                    {state.status === "error" && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{state.message}</p>}
                    {state.status !== "verifying" && (
                        <Link href="/auth/login" className="nx-link mt-4 inline-block text-sm">
                            Ir a iniciar sesión
                        </Link>
                    )}
                </div>
            </main>
        </>
    );
}
