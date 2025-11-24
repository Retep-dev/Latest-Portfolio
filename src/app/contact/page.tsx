import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
                <PageTransition>
                    <Section className="pt-32 pb-10">
                        <div className="max-w-3xl mx-auto text-center mb-16">
                            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
                                Get in Touch
                            </h1>
                            <p className="text-xl text-muted-foreground leading-relaxed">
                                Have a project in mind or just want to say hi? I&apos;d love to hear
                                from you.
                            </p>
                        </div>

                        <div className="grid gap-12 md:grid-cols-2">
                            <div className="space-y-8">
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-bold">Contact Information</h2>
                                    <p className="text-muted-foreground">
                                        Feel free to reach out through any of these channels. I&apos;m
                                        always open to discussing new projects, creative ideas, or
                                        opportunities to be part of your visions.
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center space-x-4">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                                            <Mail className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">Email</p>
                                            <p className="text-muted-foreground">
                                                hello@example.com
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                                            <Phone className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">Phone</p>
                                            <p className="text-muted-foreground">+1 (555) 000-0000</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                                            <MapPin className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">Location</p>
                                            <p className="text-muted-foreground">
                                                San Francisco, CA
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <ContactForm />
                        </div>
                    </Section>
                </PageTransition>
            </main>
            <Footer />
        </div>
    );
}
