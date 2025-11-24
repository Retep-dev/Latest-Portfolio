import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { Section } from "@/components/ui/Section";
import { Timeline } from "@/components/about/Timeline";

export default function AboutPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
                <PageTransition>
                    <Section className="pt-32 pb-10">
                        <div className="max-w-3xl mx-auto text-center">
                            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
                                About Me
                            </h1>
                            <p className="text-xl text-muted-foreground leading-relaxed">
                                I&apos;m a passionate Frontend Engineer with a keen eye for design and
                                a drive for excellence. I believe in building software that is
                                not only functional but also delightful to use.
                            </p>
                        </div>
                    </Section>

                    <Section className="py-10">
                        <div className="grid gap-12 md:grid-cols-2 items-center">
                            <div className="space-y-6">
                                <h2 className="text-2xl font-bold">My Philosophy</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    I approach every project with a user-first mindset. Performance,
                                    accessibility, and scalability are not afterthoughts but core
                                    principles of my development process. I enjoy solving complex
                                    problems and turning them into simple, elegant solutions.
                                </p>
                                <p className="text-muted-foreground leading-relaxed">
                                    Continuous learning is part of my DNA. The web landscape is
                                    always evolving, and I strive to stay ahead of the curve by
                                    experimenting with new technologies and best practices.
                                </p>
                            </div>
                            <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted border border-white/10">
                                {/* Placeholder for profile image */}
                                <div className="absolute inset-0 flex items-center justify-center bg-secondary text-muted-foreground">
                                    <span className="text-lg">Profile Image</span>
                                </div>
                            </div>
                        </div>
                    </Section>

                    <Timeline />
                </PageTransition>
            </main>
            <Footer />
        </div>
    );
}
