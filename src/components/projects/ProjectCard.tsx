"use client";

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Github, ExternalLink } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export interface Project {
    title: string;
    description: string;
    tags: string[];
    image: string;
    demoUrl: string;
    repoUrl: string;
}

interface ProjectCardProps {
    project: Project;
    index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
        >
            <Card className="overflow-hidden border-white/10 bg-white/5 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 h-full flex flex-col">
                <div className="relative aspect-video w-full overflow-hidden bg-muted">
                    {/* Placeholder for project image if not provided */}
                    <div className="absolute inset-0 flex items-center justify-center bg-secondary text-muted-foreground">
                        <span className="text-lg font-medium">{project.title} Preview</span>
                    </div>
                    {/* If we had real images, we would use Next.js Image here */}
                    {/* <Image src={project.image} alt={project.title} fill className="object-cover transition-transform duration-500 hover:scale-105" /> */}
                </div>
                <CardHeader>
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                    <div className="flex flex-wrap gap-2 mt-2">
                        {project.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                            </Badge>
                        ))}
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                    <CardDescription className="text-base leading-relaxed">
                        {project.description}
                    </CardDescription>
                </CardContent>
                <CardFooter className="flex gap-4">
                    <Button variant="outline" size="sm" asChild className="w-full">
                        <Link href={project.demoUrl} target="_blank">
                            <ExternalLink className="mr-2 h-4 w-4" /> Demo
                        </Link>
                    </Button>
                    <Button variant="outline" size="sm" asChild className="w-full">
                        <Link href={project.repoUrl} target="_blank">
                            <Github className="mr-2 h-4 w-4" /> Code
                        </Link>
                    </Button>
                </CardFooter>
            </Card>
        </motion.div>
    );
}
