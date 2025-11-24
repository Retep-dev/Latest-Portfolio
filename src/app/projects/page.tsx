import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { Section } from "@/components/ui/Section";
import { ProjectCard, Project } from "@/components/projects/ProjectCard";

const allProjects: Project[] = [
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
    {
        title: "Weather App",
        description:
            "A beautiful weather application providing real-time forecasts, air quality data, and interactive maps. Uses OpenWeatherMap API and geolocation.",
        tags: ["React Native", "Expo", "API Integration"],
        image: "/projects/weather.jpg",
        demoUrl: "#",
        repoUrl: "#",
    },
    {
        title: "Portfolio Website V1",
        description:
            "My previous portfolio website built with Gatsby and Styled Components. Showcases my early work and design evolution.",
        tags: ["Gatsby", "Styled Components", "GraphQL"],
        image: "/projects/portfolio-v1.jpg",
        demoUrl: "#",
        repoUrl: "#",
    },
    {
        title: "Finance Tracker",
        description:
            "A personal finance tracking application with budget planning, expense categorization, and visual reports. Secure authentication and data encryption.",
        tags: ["Next.js", "Prisma", "PostgreSQL", "NextAuth"],
        image: "/projects/finance.jpg",
        demoUrl: "#",
        repoUrl: "#",
    },
];

export default function ProjectsPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
                <PageTransition>
                    <Section className="pt-32 pb-10">
                        <div className="max-w-3xl mx-auto text-center mb-16">
                            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
                                My Projects
                            </h1>
                            <p className="text-xl text-muted-foreground leading-relaxed">
                                A collection of my work, ranging from web applications to mobile
                                apps. Each project represents a unique challenge and a learning
                                opportunity.
                            </p>
                        </div>

                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {allProjects.map((project, index) => (
                                <ProjectCard
                                    key={project.title}
                                    project={project}
                                    index={index}
                                />
                            ))}
                        </div>
                    </Section>
                </PageTransition>
            </main>
            <Footer />
        </div>
    );
}
