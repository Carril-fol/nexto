"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { AuthError, loginWithGoogleCallback } from "@/app/features/auth/auth.services";

export default function Page() {
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);
    // Google's code is single-use; StrictMode runs effects twice in dev
    const started = useRef(false);

    useEffect(() => {
        if (started.current) return;
        started.current = true;

        loginWithGoogleCallback(window.location.search)
            .then(() => router.replace("/dashboard"))
            .catch((err) => setError(err instanceof AuthError ? err.message : "No se pudo iniciar sesión con Google."));
    }, [router]);

    return (
        <main className="flex min-h-dvh items-center justify-center bg-nx-subtle px-5">
            <div className="auth-card text-center">
                {error ? (
                    <>
                        <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error}</p>
                        <Link href="/auth/login" className="nx-link mt-4 inline-block text-sm">
                            Volver al login
                        </Link>
                    </>
                ) : (
                    <p className="text-sm text-nx-muted">Iniciando sesión con Google…</p>
                )}
            </div>
        </main>
    );
}
