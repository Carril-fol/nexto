"use client";

import { Accordion } from "@heroui/react";
import { CircleQuestionMark } from "lucide-react";
import { motion, type Variants } from "motion/react";

const REPOSITORY_URL = "https://github.com/Carril-fol/nexto-api";

const container: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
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

// TODO: revisá que cada respuesta describa exactamente cómo funciona hoy la app.
const questionsAndAnswers = [
    {
        question: "¿Es completamente gratis?",
        answer: "Sí. No hay planes pagos, límites de postulaciones ni funciones bloqueadas.",
    },
    {
        question: "¿Dónde se guardan mis datos?",
        answer: "En nuestra base de datos, asociados a tu cuenta. Solo vos podés verlos y no los compartimos con nadie.",
    },
    {
        question: "¿Puedo borrar mi cuenta?",
        answer: "Sí. Al eliminar tu cuenta se borran también todas tus postulaciones.",
    },
    {
        question: "¿Se conecta con LinkedIn u otros portales?",
        answer: "Por ahora no. Las postulaciones se cargan a mano, con la empresa, el puesto y el link a la oferta.",
    },
    {
        question: "¿Puedo ver el código?",
        answer: "Sí, el proyecto es de código abierto bajo licencia MIT. Podés revisarlo, proponer cambios o hostearlo vos mismo.",
    },
];

export default function QuestionsSection() {
    return (
        <section id="questions" className="section-wrapper bg-white px-4 py-24">
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                className="mx-auto flex w-full max-w-2xl flex-col items-center gap-12"
            >
                <div className="flex flex-col items-center gap-5 text-center">
                    <motion.span
                        variants={item}
                        className="flex size-12 items-center justify-center rounded-md bg-black text-white"
                    >
                        <CircleQuestionMark className="size-6" aria-hidden />
                    </motion.span>

                    <motion.h2
                        variants={item}
                        className="text-4xl font-bold sm:text-5xl"
                    >
                        Preguntas frecuentes
                    </motion.h2>

                    <motion.p
                        variants={item}
                        className="text-lg font-semibold text-gray-400 sm:text-xl"
                    >
                        Lo que suelen preguntar antes de empezar.
                    </motion.p>
                </div>

                <motion.div variants={item} className="w-full">
                    <Accordion className="w-full">
                        {questionsAndAnswers.map(({ question, answer }) => (
                            <Accordion.Item key={question}>
                                <Accordion.Heading>
                                    <Accordion.Trigger className="text-left text-base font-semibold">
                                        {question}
                                        <Accordion.Indicator />
                                    </Accordion.Trigger>
                                </Accordion.Heading>
                                <Accordion.Panel>
                                    <Accordion.Body className="text-gray-500">
                                        {answer}
                                    </Accordion.Body>
                                </Accordion.Panel>
                            </Accordion.Item>
                        ))}
                    </Accordion>
                </motion.div>

                <motion.p variants={item} className="text-sm text-gray-500">
                    ¿Te quedó otra duda?{" "}
                    <a
                        href={`${REPOSITORY_URL}/issues`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-black underline underline-offset-4 hover:text-gray-700"
                    >
                        Abrí un issue en GitHub
                    </a>
                </motion.p>
            </motion.div>
        </section>
    );
}
