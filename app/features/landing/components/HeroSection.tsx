"use client";

import { Button, Chip } from "@heroui/react";
import { motion, type Variants } from "motion/react";

import { STATUS } from "@/app/features/postulations/postulations.constants";

const previewRows = [
    { position: "Frontend Developer", company: "Empresa Norte", status: "interview", date: "12 oct" },
    { position: "Diseñador UX/UI", company: "Estudio Sur", status: "applied", date: "9 oct" },
    { position: "Full Stack Developer", company: "Grupo Este", status: "offer", date: "3 oct" },
    { position: "Analista de Datos", company: "Compañía Oeste", status: "rejected", date: "28 sep" },
] as const;

const container: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.1,
        },
    },
};

const item: Variants = {
    hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
    show: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function HeroSection() {
    return (
        <section className="section-wrapper min-h-screen">
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="flex w-full max-w-3xl flex-col items-center justify-center gap-10"
            >
                <div className="flex flex-col items-center gap-5 text-center">
                    <motion.h1
                        variants={item}
                        className="text-balance text-5xl font-bold tracking-tight sm:text-7xl"
                    >
                        Tus postulaciones, en un solo lugar.
                    </motion.h1>

                    <motion.p
                        variants={item}
                        className="max-w-xl text-lg text-gray-600 sm:text-xl"
                    >
                        Registrá cada oferta a la que aplicás y seguí su
                        estado hasta la respuesta final. Sin planillas,
                        sin ruido.
                    </motion.p>
                </div>

                <motion.div
                    variants={item}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                >
                    <Button
                        className="rounded-md bg-violet-700 p-6 transition-colors duration-200 ease-in-out hover:bg-violet-800"
                        size="lg"
                    >
                        Empezar gratis
                    </Button>
                </motion.div>

                <motion.div
                    variants={item}
                    role="img"
                    aria-label="Ejemplo de la lista de postulaciones con el estado de cada oferta"
                    className="w-full overflow-hidden rounded-xl border border-nx-line bg-nx-surface text-left shadow-lg"
                >
                    <div className="border-b border-nx-line px-4 py-3 text-sm font-semibold sm:px-6">
                        Mis postulaciones
                    </div>
                    <ul>
                        {previewRows.map((row) => (
                            <li
                                key={row.position}
                                className="flex items-center justify-between gap-3 border-b border-nx-line px-4 py-3 text-sm last:border-b-0 sm:px-6"
                            >
                                <div className="min-w-0">
                                    <p className="truncate font-medium">{row.position}</p>
                                    <p className="truncate text-nx-muted">{row.company}</p>
                                </div>
                                <div className="flex shrink-0 items-center gap-6">
                                    <Chip>{STATUS[row.status]}</Chip>
                                    <span className="hidden w-12 text-right tabular-nums text-nx-muted sm:block">
                                        {row.date}
                                    </span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </motion.div>
            </motion.div>
        </section>
    );
}