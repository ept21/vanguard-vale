import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Check, MapPin, School, Utensils, Train } from "lucide-react";
import { getProperty } from "@/data/properties";

// Server Component
export default async function PropertyPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const property = getProperty(slug);

    if (!property) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-ebony text-paper pb-24">
            {/* Hero Image Area */}
            <div className={`relative h-[60vh] w-full ${property.image}`}>
                <div className="absolute inset-0 bg-gradient-to-t from-ebony to-transparent opacity-90"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <h1 className="font-serif text-5xl md:text-7xl text-center px-4 tracking-tighter text-paper">
                        {property.title}
                    </h1>
                </div>
                <div className="absolute top-24 left-4 md:left-8 z-10">
                    <Link href="/collection" className="flex items-center gap-2 text-paper/70 hover:text-white transition-colors bg-black/20 p-2 rounded-full backdrop-blur-sm">
                        <ArrowLeft size={20} /> <span className="text-xs uppercase tracking-widest pr-2">Back to Collection</span>
                    </Link>
                </div>
            </div>

            <div className="container-custom -mt-20 relative z-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-ebony/50 backdrop-blur-xl border border-white/5 p-8 md:p-12 rounded-sm shadow-2xl">

                    {/* Main Content */}
                    <div className="lg:col-span-8 space-y-12">

                        {/* Key Specs Bar */}
                        <div className="flex flex-wrap gap-6 py-6 border-b border-white/10">
                            <div className="space-y-1">
                                <span className="block text-xs uppercase tracking-widest text-paper/50">Location</span>
                                <span className="font-serif text-xl">{property.location}</span>
                            </div>
                            <div className="space-y-1">
                                <span className="block text-xs uppercase tracking-widest text-paper/50">Price</span>
                                <span className="font-mono text-gold text-xl">{property.price}</span>
                            </div>
                            <div className="space-y-1">
                                <span className="block text-xs uppercase tracking-widest text-paper/50">Size</span>
                                <span className="font-serif text-xl">{property.details.sqFt} sq ft</span>
                            </div>
                        </div>

                        {/* The Narrative */}
                        <div className="space-y-6">
                            <h2 className="font-serif text-3xl md:text-4xl text-gold">The Narrative</h2>
                            <p className="font-sans text-lg leading-relaxed text-paper/80 whitespace-pre-line">
                                {property.description}
                            </p>
                        </div>

                        {/* Local Intel (AEO) */}
                        <div className="space-y-6 pt-8">
                            <h2 className="font-serif text-3xl md:text-4xl text-paper">Local Intel</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="bg-white/5 p-6 rounded-sm space-y-4">
                                    <div className="flex items-center gap-3 text-gold">
                                        <School size={20} />
                                        <span className="text-xs uppercase tracking-widest">Education</span>
                                    </div>
                                    <ul className="space-y-2">
                                        {property.intel.schools.map((item, i) => (
                                            <li key={i} className="text-sm text-paper/70">{item}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="bg-white/5 p-6 rounded-sm space-y-4">
                                    <div className="flex items-center gap-3 text-gold">
                                        <Utensils size={20} />
                                        <span className="text-xs uppercase tracking-widest">Dining</span>
                                    </div>
                                    <ul className="space-y-2">
                                        {property.intel.dining.map((item, i) => (
                                            <li key={i} className="text-sm text-paper/70">{item}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="bg-white/5 p-6 rounded-sm space-y-4">
                                    <div className="flex items-center gap-3 text-gold">
                                        <Train size={20} />
                                        <span className="text-xs uppercase tracking-widest">Connectivity</span>
                                    </div>
                                    <ul className="space-y-2">
                                        {property.intel.connectivity.map((item, i) => (
                                            <li key={i} className="text-sm text-paper/70">{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Sidebar / Technical Specs */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="bg-white/5 p-8 border border-white/5 rounded-sm sticky top-32">
                            <h3 className="font-serif text-2xl mb-6">Specification</h3>
                            <dl className="space-y-4 font-sans text-sm">
                                <div className="flex justify-between py-3 border-b border-white/5">
                                    <dt className="text-paper/50">Bedrooms</dt>
                                    <dd>{property.details.bedrooms}</dd>
                                </div>
                                <div className="flex justify-between py-3 border-b border-white/5">
                                    <dt className="text-paper/50">Bathrooms</dt>
                                    <dd>{property.details.bathrooms}</dd>
                                </div>
                                <div className="flex justify-between py-3 border-b border-white/5">
                                    <dt className="text-paper/50">EPC Rating</dt>
                                    <dd>{property.details.epc}</dd>
                                </div>
                                <div className="flex justify-between py-3 border-b border-white/5">
                                    <dt className="text-paper/50">Council Tax</dt>
                                    <dd>Band {property.details.councilTax}</dd>
                                </div>
                                <div className="flex justify-between py-3 border-b border-white/5">
                                    <dt className="text-paper/50">Tenure</dt>
                                    <dd>{property.details.tenure}</dd>
                                </div>
                            </dl>

                            <div className="mt-8 pt-8 border-t border-white/10 space-y-4">
                                <button className="w-full py-4 bg-gold text-ebony font-sans text-xs uppercase tracking-widest hover:bg-white transition-colors">
                                    Request Private Viewing
                                </button>
                                <button className="w-full py-4 border border-gold/30 text-gold font-sans text-xs uppercase tracking-widest hover:bg-gold/10 transition-colors">
                                    Download Floorplan
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
