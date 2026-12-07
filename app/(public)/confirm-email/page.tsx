"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import NavbarUnlogged from "@/app/components/NavbarUnlogged";
import { UserError, confirmEmailChange } from "@/app/features/users/users.services";

type State = { status: "confirming" | "confirmed" } | { status: "error"; message: string };

// Target of the link in the change-email mail: FRONTEND_URL/confirm-email?token=...
export default function Page() {
    const [state, setState] = useState<State>({ status: "confirming" });
    // StrictMode runs effects twice in dev; confirm only once
    const started = useRef(false);

    useEffect(() => {
        if (started.current) return;
        started.current = true;

        const token = new URLSearchParams(window.location.search).get("token");
        const confirmation = token
            ? confirmEmailChange(token)
            : Promise.reject(new UserError("Al link le falta el código. Abrilo de nuevo desde el mail."));
        confirmation
            .then(() => setState({ status: "confirmed" }))
            .catch((err) => setState({ status: "error", message: err instanceof UserError ? err.message : "No se pudo cambiar tu email." }));
    }, []);

    return (
        <>
            <NavbarUnlogged />
            <main className="auth-shell">
                <div className="auth-card text-center">
                    {state.status === "confirming" && <p className="text-sm text-nx-muted">Confirmando tu nuevo email…</p>}
                    {state.status === "confirmed" && (
                        <>
                            <h1 className="auth-title">¡Email actualizado!</h1>
                            <p className="mt-1.5 text-sm text-nx-muted">
                                Desde ahora entrás con tu nuevo email. Si usabas Google, seguís entrando igual.
                            </p>
                        </>
                    )}
                    {state.status === "error" && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{state.message}</p>}
                    {state.status !== "confirming" && (
                        <Link href="/dashboard" className="nx-link mt-4 inline-block text-sm">
                            Ir a Nexto
                        </Link>
                    )}
                </div>
            </main>
        </>
    );
}
