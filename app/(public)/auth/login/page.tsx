"use client";

import Link from "next/link";

import NavbarUnlogged from "@/app/components/NavbarUnlogged";
import LoginForm from "@/app/features/auth/components/LoginForm";

export default function Page() {
    return (
        <>
            <NavbarUnlogged />
            <main className="flex min-h-[calc(100dvh-3.5rem)] items-center justify-center bg-slate-50 px-5 py-12">
                <div className="w-full max-w-md border p-8 bg-white rounded-lg border-none">
                    <Link href="/" className="inline-flex items-center gap-2">
                        <span className="text-[15px] font-semibold tracking-tight text-slate-900">nexto.</span>
                    </Link>

                    <h1 className="mt-8 text-2xl font-semibold tracking-tight text-slate-900">Iniciá sesión</h1>
                    <p className="mt-1.5 text-sm text-slate-500">Entrá para ver proyectos para participar y las tareas.</p>

                    <div className="mt-8">
                        <LoginForm />
                    </div>

                    <p className="mt-6 text-sm text-slate-500">
                        ¿No tenés cuenta?{" "}
                        <Link href="/register" className="font-medium text-dark-600 underline-offset-2 hover:underline">
                            Creá una
                        </Link>
                    </p>
                </div>
            </main>
        </>
    );
}