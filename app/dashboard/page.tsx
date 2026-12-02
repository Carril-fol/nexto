"use client";

import { motion, type Variants } from "motion/react";

import SidebarLogged from "@/app/components/SidebarLogged";
import PostulationsSection from "@/app/features/postulations/components/PostulationsSection";
import PostulationCounts from "@/app/features/postulations/components/PostulationCounts";

const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
};

const item: Variants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Page() {
    return (
        <div className="min-h-screen bg-nx-bg text-nx-text antialiased md:flex">
            <SidebarLogged />
            <main className="flex-1">
                <section className="flex flex-col justify-start items-start px-8 py-8">
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="flex w-full max-w-5xl flex-col gap-8"
                    >
                        <div className="flex flex-col gap-1">
                            <motion.h1
                                variants={item}
                                className="text-4xl font-semibold tracking-tight"
                            >
                                Hola Folco,
                            </motion.h1>
                            <motion.p variants={item} className="text-sm text-nx-muted">
                                Acá están tus postulaciones. Seguí el estado de cada oferta.
                            </motion.p>
                        </div>

                        <motion.div variants={item}>
                            <PostulationCounts />
                        </motion.div>

                        <motion.div variants={item}>
                            <PostulationsSection />
                        </motion.div>
                    </motion.div>
                </section>
            </main>
        </div>
    );
}