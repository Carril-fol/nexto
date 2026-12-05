"use client";

import Link from "next/link";

import NavbarUnlogged from "@/app/components/NavbarUnlogged";
import ForgotPasswordForm from "@/app/features/auth/components/ForgotPasswordForm";

export default function Page() {
    return (
        <>
            <NavbarUnlogged />
            <main className="auth-shell">
                <div className="auth-card">
                    <h1 className="auth-title">Recuperá tu contraseña</h1>
                    <p className="mt-1.5 text-sm text-nx-muted">Ingresá tu email y te mandamos un link para crear una nueva.</p>

                    <div className="mt-8">
                        <ForgotPasswordForm />
                    </div>

                    <p className="mt-6 text-sm text-nx-muted">
                        ¿Te acordaste?{" "}
                        <Link href="/auth/login" className="nx-link">
                            Iniciá sesión
                        </Link>
                    </p>
                </div>
            </main>
        </>
    );
}
