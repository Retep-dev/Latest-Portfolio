"use client";

import { Section } from "@/components/ui/Section";
import { ProjectCard, Project } from "@/components/projects/ProjectCard";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const featuredProjects: Project[] = [
    {
        title: "E-Commerce Dashboard",
        description:
            "A comprehensive dashboard for managing products, orders, and analytics. Built with Next.js 14, TypeScript, and TailwindCSS. Features real-time data visualization and dark mode.",
        tags: ["Next.js", "TypeScript", "Tailwind", "Recharts"],
        image: "/projects/dashboard.jpg",
        demoUrl: "#",
        repoUrl: "#",
    },
    {
        title: "Social Media App",
        description:
            "A full-stack social platform with real-time messaging, notifications, and media sharing. Implemented using React, Firebase, and Framer Motion for smooth interactions.",
        tags: ["React", "Firebase", "Framer Motion", "Redux"],
        image: "/projects/social.jpg",
        demoUrl: "#",
        repoUrl: "#",
    },
    {
        title: "Task Management Tool",
        description:
            "A collaborative task manager with drag-and-drop functionality, team workspaces, and progress tracking. Optimized for performance and accessibility.",
        tags: ["React", "dnd-kit", "Zustand", "Node.js"],
        image: "/projects/task.jpg",
        demoUrl: "#",
        repoUrl: "#",
    },
];

export function FeaturedProjects() {
    return (
        <Section>
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row mb-12">
                <div className="space-y-2">
                    <h2 className="text-3xl font-bold tracking-tight">Featured Work</h2>
                    <p className="text-muted-foreground">
                        A selection of projects that showcase my skills.
                    </p>
                </div>
                <Button variant="ghost" asChild>
                    <Link href="/projects">
                        View All Projects <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {featuredProjects.map((project, index) => (
                    <ProjectCard key={project.title} project={project} index={index} />
                ))}
            </div>
        </Section>
    );
}
