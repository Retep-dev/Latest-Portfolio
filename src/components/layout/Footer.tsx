import Link from "next/link";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-background py-12">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-8 md:grid-cols-4">
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold">DevPortfolio</h3>
                        <p className="text-sm text-muted-foreground">
                            Building digital experiences with passion and precision.
                        </p>
                    </div>
                    <div>
                        <h4 className="mb-4 text-sm font-semibold">Links</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>
                                <Link href="/about" className="hover:text-foreground">
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link href="/projects" className="hover:text-foreground">
                                    Projects
                                </Link>
                            </li>
                            <li>
                                <Link href="/services" className="hover:text-foreground">
                                    Services
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-foreground">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="mb-4 text-sm font-semibold">Socials</h4>
                        <div className="flex space-x-4">
                            <Link
                                href="https://github.com"
                                target="_blank"
                                className="text-muted-foreground hover:text-foreground"
                            >
                                <Github className="h-5 w-5" />
                                <span className="sr-only">GitHub</span>
                            </Link>
                            <Link
                                href="https://linkedin.com"
                                target="_blank"
                                className="text-muted-foreground hover:text-foreground"
                            >
                                <Linkedin className="h-5 w-5" />
                                <span className="sr-only">LinkedIn</span>
                            </Link>
                            <Link
                                href="https://twitter.com"
                                target="_blank"
                                className="text-muted-foreground hover:text-foreground"
                            >
                                <Twitter className="h-5 w-5" />
                                <span className="sr-only">Twitter</span>
                            </Link>
                            <Link
                                href="mailto:hello@example.com"
                                className="text-muted-foreground hover:text-foreground"
                            >
                                <Mail className="h-5 w-5" />
                                <span className="sr-only">Email</span>
                            </Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="mb-4 text-sm font-semibold">Newsletter</h4>
                        <p className="mb-4 text-sm text-muted-foreground">
                            Subscribe to get the latest updates.
                        </p>
                        <form className="flex space-x-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                            />
                            <button
                                type="submit"
                                className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
                <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-muted-foreground">
                    © {new Date().getFullYear()} DevPortfolio. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
