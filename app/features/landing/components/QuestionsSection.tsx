"use client";

import { Accordion } from "@heroui/react";
import { motion, type Variants } from "motion/react";
import { REPOSITORY_URL, QUESTIONS_AND_ANSWERS } from "@/app/features/landing/landing.constants";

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

export default function QuestionsSection() {
    return (
        <section id="questions" className="section-wrapper bg-nx-surface px-4 py-24">
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-12 lg:grid-cols-[2fr_3fr]"
            >
                <div className="flex flex-col gap-5">
                    <motion.h2
                        variants={item}
                        className="text-4xl font-bold sm:text-5xl"
                    >
                        Preguntas frecuentes
                    </motion.h2>

                    <motion.p
                        variants={item}
                        className="text-lg text-nx-muted sm:text-xl"
                    >
                        Lo que suelen preguntar antes de empezar.
                    </motion.p>

                    <motion.p variants={item} className="text-sm text-nx-muted">
                        ¿Te quedó otra duda?{" "}
                        <a
                            href={`${REPOSITORY_URL}/issues`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-violet-700 dark:text-violet-400 underline underline-offset-4 hover:text-violet-800 dark:hover:text-violet-300"
                        >
                            Abrí un issue en GitHub
                        </a>
                    </motion.p>
                </div>

                <motion.div variants={item} className="w-full">
                    <Accordion className="w-full">
                        {QUESTIONS_AND_ANSWERS.map(({ question, answer }) => (
                            <Accordion.Item key={question}>
                                <Accordion.Heading>
                                    <Accordion.Trigger className="text-left text-base font-semibold">
                                        {question}
                                        <Accordion.Indicator />
                                    </Accordion.Trigger>
                                </Accordion.Heading>
                                <Accordion.Panel>
                                    <Accordion.Body className="text-nx-muted">
                                        {answer}
                                    </Accordion.Body>
                                </Accordion.Panel>
                            </Accordion.Item>
                        ))}
                    </Accordion>
                </motion.div>
            </motion.div>
        </section>
    );
}
