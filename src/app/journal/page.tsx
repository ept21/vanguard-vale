"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const ARTICLES = [
    {
        id: "wellness-architecture",
        category: "Architecture",
        title: "The 2026 Shift to Wellness Architecture",
        excerpt: "Beyond the gym and the spa: how circadian lighting, air filtration, and biophilic design are becoming the new baseline for prime residential assets.",
        date: "October 12, 2025",
        readTime: "8 min read",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2074&auto=format&fit=crop", // Modern Wellness Interior
    },
    {
        id: "micro-prime-pockets",
        category: "Market Analysis",
        title: "London's Micro-Prime Pockets",
        excerpt: "forget postcodes. The new wealth map is drawn street by street. An analysis of the hyper-local enclaves outperforming the wider PCL market.",
        date: "September 28, 2025",
        readTime: "12 min read",
        image: "https://images.unsplash.com/photo-1542665094-c355a2098d6d?q=80&w=2070&auto=format&fit=crop", // London Street Detail
    },
    {
        id: "green-belt-investing",
        category: "Investment Strategy",
        title: "Investing in the Green Belt",
        excerpt: "Navigating the complexities of planning permission and conservation areas in the Home Counties. Where capital appreciation meets conservation.",
        date: "September 15, 2025",
        readTime: "10 min read",
        image: "https://images.unsplash.com/photo-1464288550599-43d5a73451b8?q=80&w=2028&auto=format&fit=crop", // English Countryside
    }
];

export default function JournalPage() {
    return (
        <div className="min-h-screen bg-paper text-ebony pb-24">

            {/* Header */}
            <section className="pt-32 pb-24 border-b border-ebony/10 relative overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-[url('/images/hero_journal_library_1770560724706.png')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-paper/90 to-paper"></div>
                </div>
                <div className="container-custom relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-serif text-6xl md:text-9xl tracking-tighter text-ebony mb-6"
                    >
                        The Journal
                    </motion.h1>
                    <div className="flex flex-col md:flex-row justify-between items-end gap-8">
                        <p className="font-sans text-ebony/60 text-lg max-w-2xl leading-relaxed">
                            Market intelligence, architectural critique, and lifestyle curation.
                            The definitive resource for the modern property investor.
                        </p>
                        <div className="flex gap-4">
                            {["Market", "Design", "Legal", "Lifestyle"].map((tag) => (
                                <span key={tag} className="text-xs font-sans uppercase tracking-widest text-ebony/40 hover:text-navy cursor-pointer transition-colors">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Article (First One) */}
            <section className="container-custom py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="aspect-[4/3] relative overflow-hidden group cursor-pointer bg-cover bg-center"
                        style={{ backgroundImage: `url('${ARTICLES[0].image}')` }}
                    >
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6 group cursor-pointer"
                    >
                        <div className="flex items-center gap-4 text-xs font-sans uppercase tracking-widest text-navy/60">
                            <span>{ARTICLES[0].category}</span>
                            <span className="w-8 h-px bg-navy/20"></span>
                            <span>{ARTICLES[0].date}</span>
                        </div>
                        <h2 className="font-serif text-4xl md:text-6xl text-ebony group-hover:text-navy transition-colors">
                            {ARTICLES[0].title}
                        </h2>
                        <p className="font-sans text-ebony/70 leading-relaxed text-lg">
                            {ARTICLES[0].excerpt}
                        </p>
                        <div className="flex items-center gap-2 text-navy font-sans text-xs uppercase tracking-widest pt-4 group-hover:gap-3 transition-all">
                            Read Full Article <ArrowUpRight size={16} />
                        </div>
                    </motion.div>
                </div>
            </section>

            <div className="container-custom"><div className="h-px bg-ebony/10 w-full"></div></div>

            {/* Recent Articles Grid */}
            <section className="container-custom py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                    {ARTICLES.slice(1).map((article, i) => (
                        <motion.div
                            key={article.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group cursor-pointer space-y-6"
                        >
                            <div
                                className="aspect-video relative overflow-hidden bg-cover bg-center"
                                style={{ backgroundImage: `url('${article.image}')` }}
                            >
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 text-xs font-sans uppercase tracking-widest text-navy/60">
                                    <span>{article.category}</span>
                                    <span className="w-8 h-px bg-navy/20"></span>
                                    <span>{article.date}</span>
                                </div>
                                <h3 className="font-serif text-3xl md:text-4xl text-ebony group-hover:text-navy transition-colors leading-tight">
                                    {article.title}
                                </h3>
                                <p className="font-sans text-ebony/70 leading-relaxed">
                                    {article.excerpt}
                                </p>
                                <div className="flex items-center gap-2 text-navy font-sans text-xs uppercase tracking-widest pt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    Read Story <ArrowRight size={16} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Newsletter / GEO Strategy */}
            <section className="container-custom py-24">
                <div className="bg-navy text-paper p-12 md:p-24 text-center space-y-8">
                    <h3 className="font-serif text-4xl md:text-5xl">The Weekend Briefing</h3>
                    <p className="font-sans text-paper/70 max-w-lg mx-auto">
                        A weekly curation of off-market opportunities and market analysis, delivered to your inbox every Sunday morning.
                    </p>
                    <form className="max-w-md mx-auto flex gap-4">
                        <input
                            type="email"
                            placeholder="Email Address"
                            className="flex-1 bg-transparent border-b border-paper/30 py-2 focus:outline-none focus:border-gold placeholder:text-paper/30 font-sans text-paper"
                        />
                        <button type="submit" className="text-gold font-sans text-xs uppercase tracking-widest hover:text-white transition-colors">
                            Subscribe
                        </button>
                    </form>
                </div>
            </section>

        </div>
    );
}
