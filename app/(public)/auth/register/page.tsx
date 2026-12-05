"use client";

import Link from "next/link";

import NavbarUnlogged from "@/app/components/NavbarUnlogged";
import RegisterForm from "@/app/features/auth/components/RegisterForm";

export default function Page() {
    return (
        <>
            <NavbarUnlogged />
            <main className="auth-shell">
                <div className="auth-card">
                    <h1 className="auth-title">Registrarse</h1>
                    <p className="mt-1.5 text-sm text-nx-muted">Creá una cuenta para empezar a seguir tus postulaciones</p>

                    <div className="mt-8">
                        <RegisterForm />
                    </div>

                    <p className="mt-6 text-sm text-nx-muted">
                        ¿Ya tenés cuenta?{" "}
                        <Link href="/auth/login" className="nx-link">
                            Iniciá sesión
                        </Link>
                    </p>
                </div>
            </main>
        </>
    )
}