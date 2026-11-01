"use client";

import { Button } from "@heroui/react";
import { motion, type Variants } from "motion/react";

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
        <section className="section-wrapper">
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="flex w-full max-w-xl flex-col items-center justify-center gap-10"
            >
                <div className="flex flex-col gap-5 text-center">
                    <motion.h1
                        variants={item}
                        className="text-4xl font-bold sm:text-5xl"
                    >
                        Tus postulaciones, en un solo lugar.
                    </motion.h1>

                    <motion.p
                        variants={item}
                        className="text-lg font-semibold text-gray-400 sm:text-xl"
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
                        className="rounded-md bg-black p-6 transition-colors duration-200 ease-in-out hover:bg-gray-900"
                        size="lg"
                    >
                        Empezar gratis
                    </Button>
                </motion.div>
            </motion.div>
        </section>
    );
}