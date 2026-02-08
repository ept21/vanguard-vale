"use client";

import { motion } from "framer-motion";
import { TrendingUp, Search, Leaf, ShieldCheck, ArrowRight } from "lucide-react";
import { ValuerTool } from "@/components/features/ValuerTool";
import { ReadinessScore } from "@/components/features/ReadinessScore";

export default function ServicesPage() {
    return (
        <div className="min-h-screen bg-ebony text-paper pb-24">

            {/* Hero Section */}
            <section className="pt-32 pb-20 border-b border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-[url('/images/hero_services_office_1770560708936.png')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-ebony/80 to-ebony"></div>
                </div>
                <div className="container-custom relative z-10">
                    <h1 className="font-serif text-6xl md:text-8xl tracking-tighter text-paper mb-8">
                        Beyond <br /> Transactional.
                    </h1>
                    <p className="font-sans text-paper/60 max-w-2xl text-lg leading-relaxed">
                        We act as the real estate family office for the global elite.
                        Strategic acquisition, disposal, and legacy management.
                    </p>
                </div>
            </section>

            {/* The 3 Pillars */}
            <section className="py-24 container-custom">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Pillar 1 */}
                    <div className="space-y-6">
                        <div className="w-12 h-12 flex items-center justify-center border border-white/10 text-gold rounded-sm">
                            <TrendingUp />
                        </div>
                        <h3 className="font-serif text-2xl text-paper">Portfolio Diversification</h3>
                        <p className="font-sans text-paper/60 leading-relaxed text-sm">
                            Balancing high-yield urban assets in Mayfair with tax-efficient heritage estates in the Cotswolds. We model exposure against global market volatility.
                        </p>
                        <ul className="text-xs uppercase tracking-widest text-paper/40 space-y-2">
                            <li>• Yield Optimization</li>
                            <li>• Capital Appreciation</li>
                            <li>• Legacy Planning</li>
                        </ul>
                    </div>
                    {/* Pillar 2 */}
                    <div className="space-y-6">
                        <div className="w-12 h-12 flex items-center justify-center border border-white/10 text-gold rounded-sm">
                            <Search />
                        </div>
                        <h3 className="font-serif text-2xl text-paper">Acquisition Scouting</h3>
                        <p className="font-sans text-paper/60 leading-relaxed text-sm">
                            Access to the 40% of prime inventory that never lists publicly. We leverage a network of private legal counsels and family offices.
                        </p>
                        <ul className="text-xs uppercase tracking-widest text-paper/40 space-y-2">
                            <li>• Off-Market Access</li>
                            <li>• Anonymized Bidding</li>
                            <li>• Title Research</li>
                        </ul>
                    </div>
                    {/* Pillar 3 */}
                    <div className="space-y-6">
                        <div className="w-12 h-12 flex items-center justify-center border border-white/10 text-gold rounded-sm">
                            <Leaf />
                        </div>
                        <h3 className="font-serif text-2xl text-paper">Sustainability Retrofitting</h3>
                        <p className="font-sans text-paper/60 leading-relaxed text-sm">
                            Future-proofing heritage assets. We guide Grade I/II listed renovations to meet modern efficiency standards without compromising historical integrity.
                        </p>
                        <ul className="text-xs uppercase tracking-widest text-paper/40 space-y-2">
                            <li>• EPC Optimization</li>
                            <li>• Heritage Consents</li>
                            <li>• Green Financing</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Proprietary Intelligence */}
            <section className="py-24 bg-paper text-ebony">
                <div className="container-custom">
                    <h2 className="font-serif text-4xl text-center mb-16">Proprietary Intelligence</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-ebony">
                        <div>
                            <h3 className="font-serif text-2xl mb-6 text-center">The Valuer</h3>
                            <ValuerTool />
                        </div>
                        <div>
                            <h3 className="font-serif text-2xl mb-6 text-center">Investment Readiness</h3>
                            <ReadinessScore />
                        </div>
                    </div>
                </div>
            </section>

            {/* The Vanguard Process (Bento Grid) */}
            <section className="bg-navy/30 py-24 border-y border-white/5">
                <div className="container-custom">
                    <h2 className="font-serif text-4xl text-center mb-16">The Vanguard Process</h2>

                    <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-auto md:h-[600px]">
                        {/* Box 1: Discovery */}
                        <div className="md:col-span-2 row-span-1 bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-colors group">
                            <span className="text-gold font-mono text-xs mb-4 block">01</span>
                            <h3 className="font-serif text-3xl mb-4 text-paper">Deep Discovery</h3>
                            <p className="text-paper/60 text-sm">We profile not just your capital, but your lifestyle, taste, and generational goals.</p>
                            <ArrowRight className="mt-8 text-paper/20 group-hover:text-gold transition-colors" />
                        </div>

                        {/* Box 2: Verification */}
                        <div className="md:col-span-1 row-span-1 bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-colors flex flex-col justify-between">
                            <ShieldCheck className="text-gold mb-4" />
                            <div>
                                <h3 className="font-serif text-xl mb-2 text-paper">Verification</h3>
                                <p className="text-paper/60 text-xs">KYC & Source of Wealth checks pre-cleared.</p>
                            </div>
                        </div>

                        {/* Box 3: Viewing */}
                        <div className="md:col-span-1 row-span-2 bg-gradient-to-b from-gold/10 to-transparent border border-white/10 p-8 flex flex-col justify-end">
                            <h3 className="font-serif text-2xl mb-2 text-gold">Private Viewings</h3>
                            <p className="text-white/60 text-xs">Chauffeured tours of shorlisted assets, often prior to market launch.</p>
                        </div>

                        {/* Box 4: Negotiation */}
                        <div className="md:col-span-1 row-span-1 bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-colors">
                            <span className="text-gold font-mono text-xs mb-2 block">04</span>
                            <h3 className="font-serif text-xl mb-2 text-paper">Negotiation</h3>
                            <p className="text-paper/60 text-xs">Blind bidding strategies to protect your anonymity.</p>
                        </div>

                        {/* Box 5: Completion */}
                        <div className="md:col-span-2 row-span-1 bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-colors group relative overflow-hidden">
                            <div className="relative z-10">
                                <span className="text-gold font-mono text-xs mb-4 block">05</span>
                                <h3 className="font-serif text-3xl mb-4 text-paper">Execution & Concierge</h3>
                                <p className="text-paper/60 text-sm max-w-sm">Post-completion asset management, interior design commissioning, and household staffing.</p>
                            </div>
                            <div className="absolute right-0 bottom-0 opacity-10">
                                <TrendingUp size={200} />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}
