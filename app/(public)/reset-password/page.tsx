"use client";

import NavbarUnlogged from "@/app/components/NavbarUnlogged";
import ResetPasswordForm from "@/app/features/auth/components/ResetPasswordForm";

// Target of the link in the password reset email: FRONTEND_URL/reset-password?token=...
export default function Page() {
    return (
        <>
            <NavbarUnlogged />
            <main className="auth-shell">
                <div className="auth-card">
                    <h1 className="auth-title">Creá una contraseña nueva</h1>
                    <p className="mt-1.5 text-sm text-gray-500">Elegí la contraseña que vas a usar para iniciar sesión.</p>

                    <div className="mt-8">
                        <ResetPasswordForm />
                    </div>
                </div>
            </main>
        </>
    );
}
