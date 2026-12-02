"use client";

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

const steps = [
    {
        number: "01",
        title: "Agregá la oferta",
        description: "Empresa, puesto y link.",
        content:
            "Cargá cada postulación en segundos, apenas aplicás. Nada se te pierde entre pestañas y mails.",
    },
    {
        number: "02",
        title: "Actualizá el estado",
        description: "De enviada a oferta.",
        content:
            "Marcá en qué etapa está cada proceso: enviada, entrevista, prueba técnica, rechazada u oferta.",
    },
    {
        number: "03",
        title: "Mirá tu progreso",
        description: "Todo de un vistazo.",
        content:
            "Sabé cuántas postulaciones tenés activas, cuáles esperan respuesta y dónde conviene hacer seguimiento.",
    },
];

export default function FunctionsSection() {
    return (
        <section className="section-wrapper bg-gray-100">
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
                        className="text-lg text-gray-600 sm:text-xl"
                    >
                        Tres pasos para dejar de perder el hilo de tus
                        búsquedas laborales.
                    </motion.p>
                </div>

                <ol className="grid w-full grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
                    {steps.map((step) => (
                        <motion.li
                            key={step.number}
                            variants={item}
                            className="flex flex-col gap-3 border-t-2 border-violet-700 pt-5"
                        >
                            <span className="font-heading text-4xl font-bold text-violet-700">
                                {step.number}
                            </span>
                            <h3 className="text-xl font-bold">{step.title}</h3>
                            <p className="font-medium text-gray-700">{step.description}</p>
                            <p className="text-gray-600">{step.content}</p>
                        </motion.li>
                    ))}
                </ol>
            </motion.div>
        </section>
    );
}
