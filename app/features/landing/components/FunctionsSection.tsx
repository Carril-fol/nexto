"use client";

import { motion, type Variants } from "motion/react";
import { STEPS } from "@/app/features/landing/landing.constants";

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
    hidden: { opacity: 0, y: 24 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function FunctionsSection() {
    return (
        <section className="section-wrapper bg-nx-subtle">
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                className="flex w-full max-w-5xl flex-col gap-14"
            >
                <div className="flex max-w-xl flex-col gap-5">
                    <motion.h2
                        variants={item}
                        className="text-4xl font-bold sm:text-5xl"
                    >
                        Así de simple.
                    </motion.h2>

                    <motion.p
                        variants={item}
                        className="text-lg text-nx-muted sm:text-xl"
                    >
                        Tres pasos para dejar de perder el hilo de tus
                        búsquedas laborales.
                    </motion.p>
                </div>

                <ol className="grid w-full grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
                    {STEPS.map((step) => (
                        <motion.li
                            key={step.number}
                            variants={item}
                            className="flex flex-col gap-3 border-t-2 border-violet-700 pt-5"
                        >
                            <span className="font-heading text-4xl font-bold text-violet-700 dark:text-violet-400">
                                {step.number}
                            </span>
                            <h3 className="text-xl font-bold">{step.title}</h3>
                            <p className="font-medium text-nx-muted">{step.description}</p>
                            <p className="text-nx-muted">{step.content}</p>
                        </motion.li>
                    ))}
                </ol>
            </motion.div>
        </section>
    );
}
