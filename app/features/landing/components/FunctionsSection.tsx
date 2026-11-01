"use client";

import { Card } from "@heroui/react";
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
                className="flex w-full max-w-5xl flex-col items-center justify-center gap-14"
            >
                <div className="flex max-w-xl flex-col gap-5 text-center">
                    <motion.h2
                        variants={item}
                        className="text-4xl font-bold sm:text-5xl"
                    >
                        Así de simple.
                    </motion.h2>

                    <motion.p
                        variants={item}
                        className="text-lg font-semibold text-gray-500 sm:text-xl"
                    >
                        Tres pasos para dejar de perder el hilo de tus
                        búsquedas laborales.
                    </motion.p>
                </div>

                <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
                    {steps.map((step) => (
                        <motion.div
                            key={step.number}
                            variants={item}
                            whileHover={{ y: -6 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="h-full"
                        >
                            <Card className="h-full rounded-xl p-2 shadow-sm transition-shadow duration-200 hover:shadow-lg">
                                <Card.Header className="flex flex-col items-start gap-3">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-md bg-black text-sm font-bold text-white">
                                        {step.number}
                                    </span>
                                    <div className="flex flex-col gap-1">
                                        <Card.Title className="text-xl font-bold">
                                            {step.title}
                                        </Card.Title>
                                        <Card.Description className="font-semibold text-gray-400">
                                            {step.description}
                                        </Card.Description>
                                    </div>
                                </Card.Header>

                                <Card.Content className="text-gray-600">
                                    {step.content}
                                </Card.Content>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
