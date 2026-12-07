"use client";

import { motion, type Variants } from "motion/react";

import PostulationsSection from "@/app/features/postulations/components/postulations/PostulationsSection";
import PostulationCounts from "@/app/features/postulations/components/postulations/PostulationCounts";
import { useMe } from "@/app/features/users/hooks/useMe";

const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
};

const item: Variants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Page() {
    const { data: me } = useMe();

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-12"
        >
            <div className="flex flex-col gap-1">
                <motion.span variants={item} className="text-sm font-medium text-violet-700 dark:text-violet-400">
                    Panel de control
                </motion.span>
                <motion.h1
                    variants={item}
                    className="page-title"
                >
                    {me ? `Hola, ${me.first_name || me.email}` : "Hola"}
                </motion.h1>
                <motion.p variants={item} className="text-sm text-nx-muted">
                    Acá tenés un resumen de tus postulaciones y próximos pasos.
                </motion.p>
            </div>

            <motion.div variants={item}>
                <PostulationCounts />
            </motion.div>

            <motion.div variants={item}>
                <PostulationsSection />
            </motion.div>
        </motion.div>
    );
}
