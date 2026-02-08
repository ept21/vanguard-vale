"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

// Mock Data for Listings
const FEATURED_LISTINGS = [
  {
    id: "mayfair-penthouse",
    title: "The Grosvenor Penthouse",
    location: "Mayfair, London",
    price: "£12,500,000",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
    tag: "UrbanSanctuary"
  },
  {
    id: "cotswold-manor",
    title: "Blackwood Manor",
    location: "Bibury, Cotswolds",
    price: "£8,750,000",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop",
    tag: "BiophilicHeritage"
  },
  {
    id: "chelsea-townhouse",
    title: "Cadogan Gardens",
    location: "Chelsea, London",
    price: "£15,000,000",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
    tag: "HistoricalGradeII"
  }
];

const MARKET_PULSE = [
  "MAYFAIR PRICE/SQFT: £4,200 (+2.1% YoY)",
  "COTSWOLDS DEMAND: HIGH (Waitlist Active)",
  "OFF-MARKET VOLUME: £142M Q1",
  "INTEREST RATES: STABILIZING",
  "FOREIGN INVESTMENT FLOW: STRONG",
  "SUSTAINABILITY PREMIUM: +15%"
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">

      {/* HERO SECTION */}
      <section className="relative h-[95vh] flex items-center justify-center overflow-hidden">
        {/* Background Split */}
        <div className="absolute inset-0 flex">
          <div className="w-1/2 h-full bg-ebony relative">
            <div className="absolute inset-0 bg-[url('/images/hero_home_urban_mayfair_1770560637928.png')] bg-cover bg-center opacity-60 mix-blend-overlay"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-ebony via-ebony/60 to-transparent"></div>
          </div>
          <div className="w-1/2 h-full bg-navy relative">
            <div className="absolute inset-0 bg-[url('/images/hero_home_rural_cotswolds_1770560653559.png')] bg-cover bg-center opacity-60 mix-blend-overlay"></div>
            <div className="absolute inset-0 bg-gradient-to-l from-navy via-navy/60 to-transparent"></div>
          </div>
        </div>

        {/* Texture Overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/stardust.png')" }}></div>

        {/* Hero Content */}
        <div className="relative z-10 text-center space-y-8 container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl tracking-tighter text-paper leading-[0.9]">
              Vanguard <span className="text-gold italic">&</span> Vale
            </h1>
            <p className="font-sans text-sm md:text-base tracking-[0.2em] uppercase text-paper/70 mt-6">
              High-Definition Heritage &bull; London & The Counties
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col md:flex-row gap-6 justify-center mt-12"
          >
            <Link
              href="/collection"
              className="group relative px-8 py-4 bg-paper text-ebony font-sans text-xs uppercase tracking-widest overflow-hidden"
            >
              <span className="relative z-10 group-hover:text-paper transition-colors duration-300">View The Collection</span>
              <div className="absolute inset-0 bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </Link>
            <Link
              href="/advisory"
              className="group px-8 py-4 border border-paper/20 text-paper font-sans text-xs uppercase tracking-widest hover:border-gold hover:text-gold transition-colors duration-300"
            >
              Advisory
            </Link>
          </motion.div>
        </div>
      </section>

      {/* MARKET PULSE TICKER */}
      <section className="bg-navy border-y border-white/5 py-4 overflow-hidden whitespace-nowrap">
        <div className="inline-flex animate-ticker">
          {[...MARKET_PULSE, ...MARKET_PULSE, ...MARKET_PULSE].map((item, i) => (
            <span key={i} className="mx-8 font-mono text-xs text-gold/80 tracking-widest uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-gold rounded-full"></span>
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* DUAL MARKET PHILOSOPHY */}
      <section className="section-padding bg-paper text-ebony">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-gold font-sans text-xs uppercase tracking-widest mb-4 block">The Philosophy</span>
              <h2 className="font-serif text-4xl md:text-6xl mb-6 text-ebony">The Dual-Market Advantage</h2>
              <p className="font-sans text-ebony/70 leading-relaxed mb-6 text-lg">
                Our clients do not live in a vacuum. They move fluidly between the boardroom in the City and the retreat in the shires. Vanguard & Vale is the only consultancy built around this lifestyle.
              </p>
              <p className="font-sans text-ebony/70 leading-relaxed mb-8">
                We bridge the gap between Mayfair's frantic pulse and the Cotswolds' restorative calm, offering a unified strategy for your entire portfolio.
              </p>
              <Link href="/about" className="text-navy font-serif italic text-lg hover:underline decoration-gold underline-offset-4">
                Read our philosophy &rarr;
              </Link>
            </div>
            <div className="aspect-square bg-ebony/5 relative p-8 md:p-12">
              <div className="absolute inset-0 border border-ebony/10 m-4"></div>
              <div className="h-full flex flex-col justify-center items-center text-center space-y-6">
                <div className="space-y-2">
                  <span className="block font-serif text-5xl text-navy">142</span>
                  <span className="block font-sans text-xs uppercase tracking-widest text-ebony/50">Off-Market Transactions</span>
                </div>
                <div className="w-12 h-px bg-ebony/20"></div>
                <div className="space-y-2">
                  <span className="block font-serif text-5xl text-navy">£1.2B</span>
                  <span className="block font-sans text-xs uppercase tracking-widest text-ebony/50">Portfolio Value Managed</span>
                </div>
                <div className="w-12 h-px bg-ebony/20"></div>
                <div className="space-y-2">
                  <span className="block font-serif text-5xl text-navy">24/7</span>
                  <span className="block font-sans text-xs uppercase tracking-widest text-ebony/50">Private Office Access</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CURATED ENCLAVES (NEW) */}
      <section className="py-0 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 h-[60vh]">
          {/* Enclave 1: Mayfair */}
          <div className="relative group overflow-hidden border-r border-white/10">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: "url('/images/enclave_mayfair_1770563052122.png')" }}
            ></div>
            <div className="absolute inset-0 bg-ebony/60 group-hover:bg-ebony/40 transition-colors duration-500"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-paper">
              <span className="font-sans text-xs uppercase tracking-widest mb-2 opacity-50 group-hover:opacity-100 transition-opacity">London</span>
              <h3 className="font-serif text-3xl">Mayfair</h3>
            </div>
          </div>
          {/* Enclave 2: Chelsea */}
          <div className="relative group overflow-hidden border-r border-white/10">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: "url('/images/enclave_chelsea_1770563068844.png')" }}
            ></div>
            <div className="absolute inset-0 bg-ebony/60 group-hover:bg-ebony/40 transition-colors duration-500"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-paper">
              <span className="font-sans text-xs uppercase tracking-widest mb-2 opacity-50 group-hover:opacity-100 transition-opacity">London</span>
              <h3 className="font-serif text-3xl">Chelsea</h3>
            </div>
          </div>
          {/* Enclave 3: Cotswolds */}
          <div className="relative group overflow-hidden border-r border-white/10">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: "url('/images/enclave_cotswolds_1770563092568.png')" }}
            ></div>
            <div className="absolute inset-0 bg-ebony/60 group-hover:bg-ebony/40 transition-colors duration-500"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-paper">
              <span className="font-sans text-xs uppercase tracking-widest mb-2 opacity-50 group-hover:opacity-100 transition-opacity">Countryside</span>
              <h3 className="font-serif text-3xl">Cotswolds</h3>
            </div>
          </div>
          {/* Enclave 4: Surrey */}
          <div className="relative group overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?q=80&w=2070')" }}
            ></div>
            <div className="absolute inset-0 bg-ebony/60 group-hover:bg-ebony/40 transition-colors duration-500"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-paper">
              <span className="font-sans text-xs uppercase tracking-widest mb-2 opacity-50 group-hover:opacity-100 transition-opacity">Countryside</span>
              <h3 className="font-serif text-3xl">Surrey</h3>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED COLLECTION PREVIEW */}
      <section className="section-padding bg-ebony">
        <div className="container-custom">
          <div className="flex justify-between items-end mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-4xl md:text-5xl text-paper">Curated Portfolio</h2>
              <p className="font-sans text-paper/50 mt-2 text-sm max-w-md">
                An exclusive selection of off-market opportunities and architectural masterpieces.
              </p>
            </motion.div>
            <Link href="/collection" className="hidden md:flex items-center gap-2 text-gold font-sans text-xs uppercase tracking-widest hover:text-white transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURED_LISTINGS.map((listing, index) => (
              <motion.div
                key={listing.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div
                  className="relative aspect-[3/4] overflow-hidden mb-6 bg-cover bg-center"
                  style={{ backgroundImage: `url('${listing.image}')` }}
                >
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>

                  {/* Image Tag */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-ebony/80 backdrop-blur text-gold text-[10px] font-sans uppercase tracking-widest border border-gold/20">
                      {listing.tag}
                    </span>
                  </div>
                </div>

                <h3 className="font-serif text-2xl text-paper group-hover:text-gold transition-colors">{listing.title}</h3>
                <p className="font-sans text-paper/60 text-xs uppercase tracking-widest mt-2">{listing.location}</p>
                <p className="font-mono text-gold text-sm mt-1">{listing.price}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 md:hidden flex justify-center">
            <Link href="/collection" className="flex items-center gap-2 text-gold font-sans text-xs uppercase tracking-widest hover:text-white transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* GLOBAL REACH (NEW) */}
      <section className="bg-navy py-24 border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-no-repeat bg-center bg-contain"></div>
        <div className="container-custom relative z-10 text-center">
          <span className="text-gold font-sans text-xs uppercase tracking-widest mb-4 block">International</span>
          <h2 className="font-serif text-4xl md:text-5xl text-paper mb-12">A Global Footprint</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="p-6 border border-white/5 bg-ebony/50 backdrop-blur-sm">
              <h3 className="font-serif text-2xl text-paper mb-1">London</h3>
              <p className="font-sans text-xs text-paper/50 uppercase tracking-widest">Headquarters</p>
            </div>
            <div className="p-6 border border-white/5 bg-ebony/50 backdrop-blur-sm">
              <h3 className="font-serif text-2xl text-paper mb-1">New York</h3>
              <p className="font-sans text-xs text-paper/50 uppercase tracking-widest">Partner Office</p>
            </div>
            <div className="p-6 border border-white/5 bg-ebony/50 backdrop-blur-sm">
              <h3 className="font-serif text-2xl text-paper mb-1">Dubai</h3>
              <p className="font-sans text-xs text-paper/50 uppercase tracking-widest">Private Client</p>
            </div>
            <div className="p-6 border border-white/5 bg-ebony/50 backdrop-blur-sm">
              <h3 className="font-serif text-2xl text-paper mb-1">Singapore</h3>
              <p className="font-sans text-xs text-paper/50 uppercase tracking-widest">Wealth Advisory</p>
            </div>
          </div>
        </div>
      </section>

      {/* THE VANGUARD STANDARD (NEW) */}
      <section className="section-padding bg-paper text-ebony">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <h2 className="font-serif text-4xl md:text-5xl max-w-xl">The Gold Standard of Representation</h2>
            <Link href="/advisory" className="px-8 py-4 bg-navy text-paper font-sans text-xs uppercase tracking-widest hover:bg-ebony transition-colors duration-300 inline-block">
              Our Methodology
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-ebony/10">
            <div className="border-b md:border-b-0 md:border-r border-ebony/10 p-8 hover:bg-ebony/5 transition-colors group">
              <span className="text-ebony/30 font-mono text-xs mb-4 block group-hover:text-gold transition-colors">01</span>
              <h3 className="font-serif text-2xl mb-4">Hyper-Local Intel</h3>
              <p className="font-sans text-ebony/60 text-sm leading-relaxed">
                We don't just know the street price; we know the neighbour's renovation plans, the school catchment shifts, and the quiet listings before they print.
              </p>
            </div>
            <div className="border-b md:border-b-0 md:border-r border-ebony/10 p-8 hover:bg-ebony/5 transition-colors group">
              <span className="text-ebony/30 font-mono text-xs mb-4 block group-hover:text-gold transition-colors">02</span>
              <h3 className="font-serif text-2xl mb-4">Creative Structuring</h3>
              <p className="font-sans text-ebony/60 text-sm leading-relaxed">
                From leasehold enfranchisement to SPV acquisitions, our technical proficiency ensures your capital works as hard as the asset itself.
              </p>
            </div>
            <div className="p-8 hover:bg-ebony/5 transition-colors group">
              <span className="text-ebony/30 font-mono text-xs mb-4 block group-hover:text-gold transition-colors">03</span>
              <h3 className="font-serif text-2xl mb-4">Post-Completion</h3>
              <p className="font-sans text-ebony/60 text-sm leading-relaxed">
                Our relationship begins at exchange. We oversee refurbishment, curate interior design teams, and manage household staffing for a turnkey arrival.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL / TESTIMONIAL (Existing) */}
      <section className="bg-navy py-32 border-y border-white/5">
        <div className="container-custom text-center">
          <Star className="w-6 h-6 text-gold mx-auto mb-8" />
          <blockquote className="font-serif text-3xl md:text-5xl lg:text-6xl text-paper leading-tight max-w-5xl mx-auto mb-12">
            &ldquo;Vanguard & Vale operates with a discretion that is almost spectral. They secured our Cotswolds estate before it even whispered on the open market.&rdquo;
          </blockquote>
          <cite className="not-italic text-sm font-sans uppercase tracking-widest text-paper/50">
            &mdash; Private Client, Sovereign Family Office
          </cite>
        </div>
      </section>

      {/* PRIVATE OFFICE TEASER (NEW) */}
      <section className="bg-ebony py-32 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px]"></div>

        <div className="container-custom relative z-10 flex flex-col items-center text-center">
          <span className="text-gold font-sans text-xs uppercase tracking-widest mb-4">By Invitation</span>
          <h2 className="font-serif text-5xl md:text-7xl text-paper mb-8">The Private Office</h2>
          <p className="font-sans text-paper/60 max-w-2xl text-lg leading-relaxed mb-12">
            For acquisitions exceeding £10M, our Private Office offers a dedicated advisory suite.
            Genealogical title research, anonymous negotiation, and off-market portfolio access.
          </p>
          <Link
            href="/contact"
            className="px-12 py-5 bg-gold text-ebony font-sans text-xs uppercase tracking-widest hover:bg-white transition-colors"
          >
            Initiate Inquiry
          </Link>
        </div>
      </section>

    </div>
  );
}
