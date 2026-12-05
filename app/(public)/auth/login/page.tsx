"use client";

import Link from "next/link";

import NavbarUnlogged from "@/app/components/NavbarUnlogged";
import GoogleLoginButton from "@/app/features/auth/components/GoogleLoginButton";
import LoginForm from "@/app/features/auth/components/LoginForm";

export default function Page() {
    return (
        <>
            <NavbarUnlogged />
            <main className="auth-shell">
                <div className="auth-card">
                    <h1 className="auth-title">Iniciá sesión</h1>
                    <p className="mt-1.5 text-sm text-nx-muted">Entrá para ver proyectos para participar y las tareas.</p>

                    <div className="mt-8">
                        <LoginForm />
                    </div>

                    <div className="my-6 flex items-center gap-3 text-xs text-nx-muted">
                        <span className="h-px flex-1 bg-nx-line" />
                        o
                        <span className="h-px flex-1 bg-nx-line" />
                    </div>

                    <GoogleLoginButton />

                    <p className="mt-6 text-sm text-nx-muted">
                        ¿No tenés cuenta?{" "}
                        <Link href="/auth/register" className="nx-link">
                            Creá una
                        </Link>
                    </p>
                </div>
            </main>
        </>
    );
}