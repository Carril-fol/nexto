import { Button } from "@heroui/react";
import { motion, type Variants } from "motion/react";

const container: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.1 },
    },
};

const item: Variants = {
    hidden: { opacity: 0, y: 16 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" },
    },
};

export default function CTASection() {
    return (
        <section aria-labelledby="cta-title" className="section-wrapper bg-black">
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
                className="flex w-full max-w-xl flex-col items-center gap-10 text-center"
            >
                <div className="flex flex-col gap-4">
                    <motion.h2
                        id="cta-title"
                        variants={item}
                        className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl"
                    >
                        ¿Listo para empezar?
                    </motion.h2>

                    <motion.p
                        variants={item}
                        className="text-pretty text-lg text-white/70 sm:text-xl"
                    >
                        Sumate hoy y descubrí todo lo que podés lograr. Es rápido, simple y gratis.
                    </motion.p>
                </div>

                <motion.div variants={item} className="flex flex-col items-center gap-3">
                    <Button
                        size="lg"
                        className="rounded-md bg-white px-8 font-semibold text-black transition-colors duration-200 hover:bg-white/90"
                    >
                        Comenzar ahora
                    </Button>

                    <span className="text-sm text-white/50">
                        Sin compromiso. Completamente gratis.
                    </span>
                </motion.div>
            </motion.div>
        </section>
    );
}