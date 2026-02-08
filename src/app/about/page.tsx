"use client";

import { motion } from "framer-motion";
import { Globe, Shield, Award } from "lucide-react";

const LOCATIONS = [
    { city: "London", coords: "topics-center" },
    { city: "New York", coords: "top-1/3 left-[20%]" },
    { city: "Dubai", coords: "top-[45%] right-[30%]" },
    { city: "Tel Aviv", coords: "top-[42%] right-[35%]" },
];

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-ebony text-paper pb-24">

            {/* Hero / Philosophy */}
            <section className="pt-32 pb-24 border-b border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-[url('/images/hero_about_heritage_1770560755786.png')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-ebony/90 to-ebony"></div>
                </div>
                <div className="container-custom relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="text-gold font-sans text-xs uppercase tracking-widest mb-4 block">The Heritage</span>
                            <h1 className="font-serif text-5xl md:text-7xl tracking-tighter text-paper mb-8 leading-none">
                                Discretion as a Service.
                            </h1>
                            <div className="space-y-6 text-paper/70 font-sans leading-relaxed text-lg">
                                <p>
                                    Vanguard & Vale was born from a singular observation: the traditional estate agency model—loud, transactional, and volume-obsessed—is fundamentally incompatible with the needs of the ultra-high-net-worth individual.
                                </p>
                                <p>
                                    We are not agents; we are advisors. We operate in the shadows, executing complex acquisitions with military precision and absolute confidentiality. Our currency is not commission, but trust.
                                </p>
                            </div>

                            <div className="mt-12 grid grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <Shield className="text-gold mb-2" />
                                    <h3 className="font-serif text-xl">Absolute Privacy</h3>
                                    <p className="text-sm text-paper/50">Details never leave the vault.</p>
                                </div>
                                <div className="space-y-2">
                                    <Award className="text-gold mb-2" />
                                    <h3 className="font-serif text-xl">Heritage Expertise</h3>
                                    <p className="text-sm text-paper/50">Custodians of history.</p>
                                </div>
                            </div>

                        </motion.div>

                        <div className="relative aspect-[3/4] bg-navy/20 p-8 border border-white/5">
                            {/* Abstract Image Placeholder */}
                            <div className="absolute inset-4 border border-white/10 flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1460518451285-97b6aa326961?q=80&w=2070')] bg-cover bg-center">
                                <div className="absolute inset-0 bg-ebony/60"></div>
                                <span className="font-serif text-9xl text-white/10 italic relative z-10">V&V</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Global Network Map */}
            <section className="py-32 bg-navy/20 overflow-hidden relative">
                <div className="container-custom relative z-10 text-center mb-16">
                    <h2 className="font-serif text-4xl mb-4">The Global Network</h2>
                    <p className="text-paper/60 font-sans">Connecting capital from the world's financial axes to the British Isles.</p>
                </div>

                <div className="relative container-custom h-[400px] md:h-[600px] w-full border border-white/5 bg-ebony/50 rounded-sm">
                    {/* Map Grid Background */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

                    {/* Locations */}
                    {LOCATIONS.map((loc, i) => (
                        <motion.div
                            key={loc.city}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2, type: "spring" }}
                            className={`absolute ${loc.coords} flex flex-col items-center gap-2 transform -translate-x-1/2 -translate-y-1/2`}
                            style={loc.city === "London" ? { top: "30%", left: "48%" } : {}} // Manual override for exact visual placement if needed based on CSS classes logic
                        >
                            <div className="w-3 h-3 bg-gold rounded-full relative">
                                <div className="absolute inset-0 bg-gold rounded-full animate-ping opacity-50"></div>
                            </div>
                            <span className="font-sans text-xs uppercase tracking-widest text-paper shadow-black drop-shadow-md">{loc.city}</span>
                        </motion.div>
                    ))}

                    {/* Connection Lines (Simulated with absolute positioning or SVG) */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                        <path d="M 50% 30% Q 25% 40% 20% 45%" fill="none" stroke="#B5A642" strokeWidth="1" /> {/* London to NYC */}
                        <path d="M 50% 30% Q 60% 45% 70% 45%" fill="none" stroke="#B5A642" strokeWidth="1" /> {/* London to Dubai */}
                    </svg>
                </div>
            </section>

        </div>
    );
}
