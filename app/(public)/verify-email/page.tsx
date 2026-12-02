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
            <main className="flex min-h-[calc(100dvh-3.5rem)] items-center justify-center bg-gray-50 px-5 py-12">
                <div className="w-full max-w-md rounded-xl bg-white p-8 text-center">
                    {state.status === "verifying" && <p className="text-sm text-gray-500">Verificando tu email…</p>}
                    {state.status === "verified" && (
                        <>
                            <h1 className="text-2xl font-semibold tracking-tight text-gray-900">¡Email verificado!</h1>
                            <p className="mt-1.5 text-sm text-gray-500">Ya podés iniciar sesión con tu cuenta.</p>
                        </>
                    )}
                    {state.status === "error" && <p role="alert" className="text-sm text-red-700">{state.message}</p>}
                    {state.status !== "verifying" && (
                        <Link href="/auth/login" className="mt-4 inline-block text-sm font-medium text-violet-700 underline-offset-2 hover:underline">
                            Ir a iniciar sesión
                        </Link>
                    )}
                </div>
            </main>
        </>
    );
}
