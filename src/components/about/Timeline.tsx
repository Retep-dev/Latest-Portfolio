"use client";

import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { motion } from "framer-motion";

const experience = [
    {
        role: "Senior Frontend Engineer",
        company: "Tech Innovators Inc.",
        period: "2023 - Present",
        description:
            "Leading the frontend team in rebuilding the core product dashboard. Improved performance by 40% and established a new design system.",
        skills: ["React", "Next.js", "TypeScript", "GraphQL"],
    },
    {
        role: "Frontend Developer",
        company: "Creative Solutions Agency",
        period: "2021 - 2023",
        description:
            "Developed responsive websites and web applications for various clients. Collaborated closely with designers to implement pixel-perfect UIs.",
        skills: ["Vue.js", "Nuxt", "SCSS", "GSAP"],
    },
    {
        role: "Junior Web Developer",
        company: "StartUp Hub",
        period: "2020 - 2021",
        description:
            "Assisted in the development of a SaaS platform. Fixed bugs, implemented new features, and participated in code reviews.",
        skills: ["React", "JavaScript", "Redux", "Bootstrap"],
    },
];

export function Timeline() {
    return (
        <Section>
            <h2 className="text-3xl font-bold tracking-tight mb-12 text-center">
                Professional Journey
            </h2>
            <div className="relative border-l border-white/10 ml-4 md:ml-12 space-y-12">
                {experience.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="relative pl-8 md:pl-12"
                    >
                        <div className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-background" />
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                            <h3 className="text-xl font-semibold">{item.role}</h3>
                            <span className="text-sm text-muted-foreground font-mono">
                                {item.period}
                            </span>
                        </div>
                        <div className="text-lg font-medium text-primary mb-2">
                            {item.company}
                        </div>
                        <p className="text-muted-foreground mb-4 max-w-2xl">
                            {item.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {item.skills.map((skill) => (
                                <Badge key={skill} variant="secondary" className="text-xs">
                                    {skill}
                                </Badge>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
