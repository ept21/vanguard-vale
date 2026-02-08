"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, Loader2 } from "lucide-react";

export function ValuerTool() {
    const [postcode, setPostcode] = useState("");
    const [sqFt, setSqFt] = useState("");
    const [isCalculating, setIsCalculating] = useState(false);
    const [result, setResult] = useState<{ min: string; max: string } | null>(null);

    const handleCalculate = (e: React.FormEvent) => {
        e.preventDefault();
        setIsCalculating(true);

        // Deterministic Logic
        setTimeout(() => {
            const area = parseInt(sqFt.replace(/,/g, ""));
            let minRate = 800;
            let maxRate = 1200;

            const pc = postcode.toUpperCase();
            if (pc.startsWith("SW1") || pc.startsWith("W1") || pc.startsWith("WC1")) {
                minRate = 2500;
                maxRate = 4500;
            } else if (pc.startsWith("SW3") || pc.startsWith("SW7") || pc.startsWith("W8")) {
                minRate = 2000;
                maxRate = 3500;
            } else if (pc.startsWith("OX") || pc.startsWith("GL")) { // Cotswolds
                minRate = 900;
                maxRate = 1800;
            }

            const minVal = (area * minRate).toLocaleString("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 });
            const maxVal = (area * maxRate).toLocaleString("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 });

            setResult({ min: minVal, max: maxVal });
            setIsCalculating(false);
        }, 1500);
    };

    return (
        <div className="bg-ebony border border-white/5 p-8 md:p-12 rounded-sm max-w-xl mx-auto">
            <div className="flex items-center gap-3 mb-6 text-gold">
                <Calculator />
                <span className="text-xs uppercase tracking-widest">The Valuer</span>
            </div>
            <h3 className="font-serif text-3xl text-paper mb-2">Instant Valuation</h3>
            <p className="font-sans text-paper/60 text-sm mb-8">
                Algorithmic estimation based on 2026 sold prices in Prime Central London and Home Counties.
            </p>

            <form onSubmit={handleCalculate} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-paper/50 block">Postcode Outward</label>
                        <input
                            required
                            value={postcode}
                            onChange={(e) => setPostcode(e.target.value)}
                            placeholder="e.g. SW1X"
                            className="w-full bg-white/5 border border-white/10 p-3 text-paper focus:border-gold focus:outline-none uppercase"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-paper/50 block">Square Footage</label>
                        <input
                            required
                            type="number"
                            value={sqFt}
                            onChange={(e) => setSqFt(e.target.value)}
                            placeholder="e.g. 2500"
                            className="w-full bg-white/5 border border-white/10 p-3 text-paper focus:border-gold focus:outline-none"
                        />
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {result ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-gold/10 border border-gold/20 p-6 text-center"
                        >
                            <span className="block text-xs uppercase tracking-widest text-gold mb-2">Estimated Value Range</span>
                            <div className="font-serif text-3xl text-paper">
                                {result.min} - {result.max}
                            </div>
                            <button
                                onClick={() => setResult(null)}
                                className="mt-4 text-[10px] uppercase tracking-widest text-paper/50 hover:text-white"
                            >
                                Reset Calculation
                            </button>
                        </motion.div>
                    ) : (
                        <button
                            type="submit"
                            disabled={isCalculating}
                            className="w-full bg-white text-ebony py-4 font-sans text-xs uppercase tracking-widest hover:bg-gold transition-colors disabled:opacity-50 flex justify-center"
                        >
                            {isCalculating ? <Loader2 className="animate-spin" /> : "Generate Valuation"}
                        </button>
                    )}
                </AnimatePresence>
            </form>
        </div>
    );
}
