"use client";

import Link from "next/link";

import NavbarUnlogged from "@/app/components/NavbarUnlogged";
import RegisterForm from "@/app/features/auth/components/RegisterForm";

export default function Page() {
    return (
        <>
            <NavbarUnlogged />
            <main className="flex min-h-[calc(100dvh-3.5rem)] items-center justify-center bg-slate-50 px-5 py-12">
                <div className="w-full max-w-md border p-8 bg-white rounded-lg border-none">
                    <Link href="/" className="inline-flex items-center gap-2">
                        <span className="text-[15px] font-semibold tracking-tight text-slate-900">nexto.</span>
                    </Link>

                    <h1 className="mt-8 text-2xl font-semibold tracking-tight text-slate-900">Registrarse</h1>
                    <p className="mt-1.5 text-sm text-slate-500">Creá una cuenta para empezar a seguir tus postulaciones</p>

                    <div className="mt-8">
                        <RegisterForm />
                    </div>

                    <p className="mt-6 text-sm text-slate-500">
                        ¿Ya tenés cuenta?{" "}
                        <Link href="/auth/login" className="font-medium text-dark-600 underline-offset-2 hover:underline">
                            Iniciá sesión
                        </Link>
                    </p>
                </div>
            </main>
        </>
    )
}