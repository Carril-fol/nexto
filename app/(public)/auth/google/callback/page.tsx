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
        <main className="flex min-h-dvh items-center justify-center bg-gray-50 px-5">
            <div className="w-full max-w-md rounded-xl bg-white p-8 text-center">
                {error ? (
                    <>
                        <p role="alert" className="text-sm text-red-700">{error}</p>
                        <Link href="/auth/login" className="mt-4 inline-block text-sm font-medium text-violet-700 underline-offset-2 hover:underline">
                            Volver al login
                        </Link>
                    </>
                ) : (
                    <p className="text-sm text-gray-500">Iniciando sesión con Google…</p>
                )}
            </div>
        </main>
    );
}
