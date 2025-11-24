import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { Section } from "@/components/ui/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Code, Smartphone, Layout, Server, Zap, Users } from "lucide-react";

const services = [
    {
        title: "Frontend Development",
        description:
            "Building responsive, scalable, and maintainable web applications using modern frameworks like React and Next.js.",
        icon: Code,
    },
    {
        title: "Mobile App Development",
        description:
            "Creating cross-platform mobile applications with React Native that offer a native-like user experience.",
        icon: Smartphone,
    },
    {
        title: "UI Engineering",
        description:
            "Translating design mockups into pixel-perfect, interactive user interfaces with a focus on usability and accessibility.",
        icon: Layout,
    },
    {
        title: "API Integration",
        description:
            "Seamlessly integrating third-party APIs and backend services to power dynamic and data-driven applications.",
        icon: Server,
    },
    {
        title: "Performance Optimization",
        description:
            "Auditing and optimizing web applications for speed, efficiency, and better Core Web Vitals scores.",
        icon: Zap,
    },
    {
        title: "Code Review & Mentorship",
        description:
            "Providing constructive code reviews and mentoring junior developers to improve code quality and team productivity.",
        icon: Users,
    },
];

export default function ServicesPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
                <PageTransition>
                    <Section className="pt-32 pb-10">
                        <div className="max-w-3xl mx-auto text-center mb-16">
                            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
                                Services
                            </h1>
                            <p className="text-xl text-muted-foreground leading-relaxed">
                                I offer a range of technical services to help businesses and
                                startups bring their ideas to life.
                            </p>
                        </div>

                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {services.map((service) => (
                                <Card
                                    key={service.title}
                                    className="border-white/10 bg-white/5 transition-colors hover:border-primary/50 hover:bg-primary/5"
                                >
                                    <CardHeader>
                                        <service.icon className="h-10 w-10 text-primary mb-4" />
                                        <CardTitle>{service.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground">
                                            {service.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </Section>
                </PageTransition>
            </main>
            <Footer />
        </div>
    );
}
