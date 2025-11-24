"use client";

import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";

const technologies = [
    "React",
    "Next.js",
    "TypeScript",
    "TailwindCSS",
    "Node.js",
    "GraphQL",
    "Framer Motion",
    "PostgreSQL",
    "Firebase",
    "React Native",
];

export function TechStack() {
    return (
        <Section className="border-y border-white/5 bg-white/5">
            <div className="flex flex-col items-center text-center mb-10">
                <h2 className="text-2xl font-bold tracking-tight mb-4">
                    Technologies I Work With
                </h2>
                <p className="text-muted-foreground">
                    My preferred stack for building scalable applications.
                </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                {technologies.map((tech, index) => (
                    <motion.div
                        key={tech}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        viewport={{ once: true }}
                        className="flex items-center justify-center rounded-xl border border-white/10 bg-background px-6 py-4 shadow-sm transition-colors hover:border-primary/50 hover:bg-primary/5"
                    >
                        <span className="font-medium">{tech}</span>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
