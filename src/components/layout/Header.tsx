"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
    { label: "The Collection", href: "/collection" },
    { label: "Advisory", href: "/advisory" },
    { label: "The Journal", href: "/journal" },
    { label: "Heritage", href: "/about" },
];

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
                isScrolled ? "bg-ebony/90 backdrop-blur-md border-white/5 py-4" : "bg-transparent py-6"
            )}
        >
            <div className="container-custom flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="z-50 group">
                    <span className="font-serif text-2xl tracking-tighter text-paper group-hover:text-gold transition-colors duration-300">
                        Vanguard <span className="text-gold">&</span> Vale
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-sm font-sans tracking-wide text-paper/80 hover:text-gold transition-colors uppercase"
                        >
                            {item.label}
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        className="px-6 py-2 bg-paper text-ebony font-sans text-xs uppercase tracking-widest hover:bg-gold transition-colors duration-300"
                    >
                        Contact
                    </Link>
                </nav>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden z-50 text-paper"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    <div className="space-y-2">
                        <span className={cn("block w-8 h-0.5 bg-current transition-transform", isMobileMenuOpen && "rotate-45 translate-y-2.5")} />
                        <span className={cn("block w-8 h-0.5 bg-current transition-opacity", isMobileMenuOpen && "opacity-0")} />
                        <span className={cn("block w-8 h-0.5 bg-current transition-transform", isMobileMenuOpen && "-rotate-45 -translate-y-2.5")} />
                    </div>
                </button>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="absolute top-0 left-0 right-0 min-h-screen bg-ebony p-8 pt-32 flex flex-col gap-8 md:hidden"
                        >
                            {NAV_ITEMS.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-3xl font-serif text-paper hover:text-gold transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <Link
                                href="/contact"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="mt-8 text-xl font-sans text-gold border border-gold/30 px-6 py-4 text-center hover:bg-gold/10 transition-colors"
                            >
                                Contact Us
                            </Link>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </header>
    );
}
