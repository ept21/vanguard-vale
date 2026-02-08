"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { Grid, List as ListIcon, MapPin, ArrowUpRight, Leaf, Waves, Landmark } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { PROPERTIES, FilterType } from "@/data/properties";

type ViewMode = "grid" | "list";

export default function CollectionPage() {
    const [viewMode, setViewMode] = useState<ViewMode>("grid");
    const [activeFilter, setActiveFilter] = useState<FilterType>("all");

    // Filter Logic
    const filteredProperties = PROPERTIES.filter(p => {
        if (activeFilter === "all") return true;
        return p.tags.includes(activeFilter);
    });

    return (
        <div className="min-h-screen bg-ebony text-paper pb-24">

            {/* Hero Section */}
            <section className="pt-40 pb-20 border-b border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-[url('/images/hero_collection_abstract_1770560688837.png')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-ebony/90 to-ebony"></div>
                </div>
                <div className="container-custom relative z-10 px-4 md:px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-3xl"
                    >
                        <h1 className="font-serif text-5xl md:text-7xl text-paper mb-6">The Collection</h1>
                        <p className="font-sans text-paper/60 text-lg leading-relaxed max-w-xl">
                            A curated anthology of Britain&apos;s most significant residences.
                            From Grade I listed townhouses to sovereign country estates.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Controls Toolbar */}
            <section className="sticky top-[80px] z-40 bg-ebony/80 backdrop-blur-md border-b border-white/5">
                <div className="container-custom py-4 flex flex-col md:flex-row justify-between items-center gap-4">

                    {/* Filters */}
                    <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto text-[10px] uppercase font-sans tracking-widest no-scrollbar">
                        <button
                            onClick={() => setActiveFilter("all")}
                            className={cn("px-4 py-2 border rounded-sm transition-all whitespace-nowrap", activeFilter === "all" ? "bg-gold text-ebony border-gold" : "border-white/10 text-paper/60 hover:border-gold hover:text-gold")}
                        >
                            All Assets
                        </button>
                        <button
                            onClick={() => setActiveFilter("blue-mind")}
                            className={cn("px-4 py-2 border rounded-sm transition-all flex items-center gap-2 whitespace-nowrap", activeFilter === "blue-mind" ? "bg-[#1A2B3C] border-[#1A2B3C] text-white" : "border-white/10 text-paper/60 hover:border-[#1A2B3C] hover:text-white")}
                        >
                            <Waves size={12} /> Blue Mind
                        </button>
                        <button
                            onClick={() => setActiveFilter("biophilic")}
                            className={cn("px-4 py-2 border rounded-sm transition-all flex items-center gap-2 whitespace-nowrap", activeFilter === "biophilic" ? "bg-[#4A5D4F] border-[#4A5D4F] text-white" : "border-white/10 text-paper/60 hover:border-[#4A5D4F] hover:text-white")}
                        >
                            <Leaf size={12} /> Biophilic
                        </button>
                        <button
                            onClick={() => setActiveFilter("historical")}
                            className={cn("px-4 py-2 border rounded-sm transition-all flex items-center gap-2 whitespace-nowrap", activeFilter === "historical" ? "bg-[#8B4513] border-[#8B4513] text-white" : "border-white/10 text-paper/60 hover:border-[#8B4513] hover:text-white")}
                        >
                            <Landmark size={12} /> Historical
                        </button>
                    </div>

                    {/* View Toggle */}
                    <div className="flex items-center gap-2 bg-white/5 p-1 rounded-sm">
                        <button
                            onClick={() => setViewMode("grid")}
                            className={cn("p-2 rounded-sm transition-colors", viewMode === "grid" ? "bg-white/10 text-gold" : "text-paper/40 hover:text-paper")}
                        >
                            <Grid size={16} />
                        </button>
                        <button
                            onClick={() => setViewMode("list")}
                            className={cn("p-2 rounded-sm transition-colors", viewMode === "list" ? "bg-white/10 text-gold" : "text-paper/40 hover:text-paper")}
                        >
                            <ListIcon size={16} />
                        </button>
                    </div>
                </div>
            </section>

            {/* Listings Display */}
            <section className="pt-12 container-custom relative min-h-[50vh]">
                <AnimatePresence mode="popLayout">
                    {viewMode === "grid" ? (
                        <motion.div
                            key="grid"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
                        >
                            {filteredProperties.map((property) => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.3 }}
                                    key={property.id}
                                    className="group cursor-pointer"
                                >
                                    <Link href={`/collection/${property.id}`}>
                                        <div className="relative aspect-[4/5] overflow-hidden bg-white/5 mb-6">
                                            {/* Simulate Image or placeholder based on ID */}
                                            <div className={`absolute inset-0 bg-gradient-to-br from-gray-800 to-black group-hover:scale-105 transition-transform duration-700`}>
                                                {property.image && <div className={`absolute inset-0 ${property.image} opacity-50 mix-blend-overlay`} />}
                                            </div>

                                            <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
                                                {property.tags.map(tag => (
                                                    <span key={tag} className="bg-ebony/80 backdrop-blur border border-white/10 text-[10px] text-paper/80 uppercase tracking-widest px-2 py-1">
                                                        {tag.replace("-", " ")}
                                                    </span>
                                                ))}
                                            </div>
                                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-ebony via-ebony/50 to-transparent pt-24 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                <span className="flex items-center gap-2 text-gold font-sans text-xs uppercase tracking-widest">
                                                    Explore Residence <ArrowUpRight size={14} />
                                                </span>
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <div className="flex justify-between items-baseline">
                                                <h3 className="font-serif text-2xl text-paper group-hover:text-gold transition-colors">{property.title}</h3>
                                                <span className="font-mono text-gold/80">{property.price}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-paper/50 text-xs uppercase tracking-widest">
                                                <MapPin size={12} /> {property.location}
                                            </div>
                                            <div className="flex gap-4 pt-2 text-paper/40 text-xs font-mono">
                                                <span>{property.details.sqFt} sq ft</span>
                                                <span>•</span>
                                                <span>{property.details.bedrooms} Beds</span>
                                                <span>•</span>
                                                <span>{property.details.bathrooms} Baths</span>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="list"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="space-y-4"
                        >
                            {filteredProperties.map((property) => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    key={property.id}
                                    className="group border border-white/5 hover:border-gold/30 bg-white/[0.02] p-6 transition-colors cursor-pointer"
                                >
                                    <Link href={`/collection/${property.id}`} className="flex flex-col md:flex-row items-center gap-8">
                                        <div className="w-full md:w-48 aspect-video bg-white/5 relative overflow-hidden flex-shrink-0">
                                            <div className={`absolute inset-0 bg-gradient-to-br from-gray-800 to-black`}>
                                                {property.image && <div className={`absolute inset-0 ${property.image} opacity-50 mix-blend-overlay`} />}
                                            </div>
                                        </div>

                                        <div className="flex-1 space-y-2 text-center md:text-left">
                                            <h3 className="font-serif text-2xl text-paper group-hover:text-gold transition-colors">{property.title}</h3>
                                            <p className="text-paper/50 text-xs uppercase tracking-widest flex items-center justify-center md:justify-start gap-2">
                                                <MapPin size={12} /> {property.location}
                                            </p>
                                        </div>

                                        <div className="flex gap-2">
                                            {property.tags.map(tag => (
                                                <span key={tag} className="bg-white/5 border border-white/10 text-[10px] text-paper/60 uppercase tracking-widest px-2 py-1">
                                                    {tag.replace("-", " ")}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="text-right min-w-[120px]">
                                            <span className="block font-mono text-gold text-lg">{property.price}</span>
                                            <span className="block text-paper/30 text-xs">{property.details.sqFt} sq ft</span>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </section>

        </div>
    );
}
