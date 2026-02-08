"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function ContactPage() {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => setIsSubmitted(true), 1000);
    };

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-ebony flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-navy/30 p-12 border border-gold/30 text-center max-w-lg rounded-sm"
                >
                    <CheckCircle className="w-16 h-16 text-gold mx-auto mb-6" />
                    <h2 className="font-serif text-4xl text-paper mb-4">Request Routed</h2>
                    <p className="font-sans text-paper/70 leading-relaxed mb-8">
                        Your inquiry has been encrypted and routed directly to a Senior Partner.
                        Expect a secure communication within 12 hours.
                    </p>
                    <button onClick={() => setIsSubmitted(false)} className="text-xs font-sans uppercase tracking-widest text-gold hover:text-white transition-colors">
                        Return to Site
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-ebony text-paper pb-24">
            <section className="pt-32 pb-12 border-b border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-[url('/images/hero_contact_lobby_1770560790454.png')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-ebony/90 to-ebony"></div>
                </div>
                <div className="container-custom text-center relative z-10">
                    <h1 className="font-serif text-6xl md:text-8xl tracking-tighter text-paper mb-6">
                        Contact
                    </h1>
                    <p className="font-sans text-paper/60 max-w-xl mx-auto">
                        For acquisitions, disposals, or portfolio restructuring.
                        Inquiries are handled with the highest level of discretion.
                    </p>
                </div>
            </section>

            <section className="container-custom py-16 max-w-3xl">
                <form onSubmit={handleSubmit} className="space-y-8 bg-paper/5 p-8 md:p-12 border border-white/5 rounded-sm">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-xs font-sans uppercase tracking-widest text-gold block">Full Name</label>
                            <input required id="name" type="text" className="w-full bg-transparent border-b border-white/20 py-3 text-paper focus:border-gold focus:outline-none transition-colors" />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-xs font-sans uppercase tracking-widest text-gold block">Private Email</label>
                            <input required id="email" type="email" className="w-full bg-transparent border-b border-white/20 py-3 text-paper focus:border-gold focus:outline-none transition-colors" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <label htmlFor="budget" className="text-xs font-sans uppercase tracking-widest text-gold block">Budget Bracket</label>
                            <select required id="budget" className="w-full bg-transparent border-b border-white/20 py-3 text-paper focus:border-gold focus:outline-none transition-colors appearance-none  rounded-none">
                                <option className="bg-ebony" value="">Select Range</option>
                                <option className="bg-ebony" value="5-10m">£5m - £10m</option>
                                <option className="bg-ebony" value="10-25m">£10m - £25m</option>
                                <option className="bg-ebony" value="25-50m">£25m - £50m</option>
                                <option className="bg-ebony" value="50m+">£50m+</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="horizon" className="text-xs font-sans uppercase tracking-widest text-gold block">Investment Horizon</label>
                            <select required id="horizon" className="w-full bg-transparent border-b border-white/20 py-3 text-paper focus:border-gold focus:outline-none transition-colors appearance-none rounded-none">
                                <option className="bg-ebony" value="">Select Timeline</option>
                                <option className="bg-ebony" value="imminent">Immediate (0-3 Months)</option>
                                <option className="bg-ebony" value="medium">Short Term (3-6 Months)</option>
                                <option className="bg-ebony" value="long">Long Term (6-12 Months)</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="message" className="text-xs font-sans uppercase tracking-widest text-gold block">Inquiry Details</label>
                        <textarea required id="message" rows={4} className="w-full bg-transparent border-b border-white/20 py-3 text-paper focus:border-gold focus:outline-none transition-colors resize-none"></textarea>
                    </div>

                    <div className="pt-8 text-center">
                        <button type="submit" className="group bg-gold text-ebony px-12 py-4 font-sans text-xs uppercase tracking-widest hover:bg-white transition-colors">
                            Submit Request <ArrowRight className="inline-block ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <p className="mt-4 text-[10px] text-paper/30 uppercase tracking-widest">
                            Encrypted via 256-bit SSL. Confidentiality Guaranteed.
                        </p>
                    </div>

                </form>
            </section>
        </div>
    );
}
