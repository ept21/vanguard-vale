"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, RefreshCw } from "lucide-react";

const QUESTIONS = [
    {
        id: 1,
        text: "What is your primary motivation?",
        options: [
            { label: "Capital Appreciation", score: 20 },
            { label: "Lifestyle / usage", score: 10 },
            { label: "Generational Wealth", score: 20 }
        ]
    },
    {
        id: 2,
        text: "Do you hold existing UK assets?",
        options: [
            { label: "Yes, extensive portfolio", score: 20 },
            { label: "Yes, single residence", score: 10 },
            { label: "No, entering market", score: 15 }
        ]
    },
    {
        id: 3,
        text: "What is your liquidity timeline?",
        options: [
            { label: "Immediate (Cash funds)", score: 20 },
            { label: "Liquidating other assets (3mo)", score: 15 },
            { label: "Financing required", score: 5 }
        ]
    },
    {
        id: 4,
        text: "Are you familiar with SDLT & Heritage constraints?",
        options: [
            { label: "Fully advised", score: 20 },
            { label: "Some knowledge", score: 10 },
            { label: "Need advisory", score: 5 }
        ]
    },
    {
        id: 5,
        text: "Preferred volatility exposure?",
        options: [
            { label: "High (Development/Value-Add)", score: 20 },
            { label: "Low (Turnkey/Yield)", score: 15 },
            { label: "Balanced", score: 10 }
        ]
    }
];

export function ReadinessScore() {
    const [step, setStep] = useState(0);
    const [totalScore, setTotalScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false);

    const handleAnswer = (score: number) => {
        const newScore = totalScore + score;
        if (step < QUESTIONS.length - 1) {
            setTotalScore(newScore);
            setStep(step + 1);
        } else {
            setTotalScore(newScore);
            setIsFinished(true);
        }
    };

    const resetQuiz = () => {
        setStep(0);
        setTotalScore(0);
        setIsFinished(false);
    };

    const getResult = () => {
        if (totalScore >= 90) return { tier: "Sovereign Tier", desc: "You are perfectly positioned for off-market 'Trophy' acquisitions." };
        if (totalScore >= 60) return { tier: "Prime Tier", desc: "Ready for market, but requires strategic structuring before acquisition." };
        return { tier: "Advisory Tier", desc: "We recommend a full Vanguard Consultation to structure your entry." };
    };

    return (
        <div className="bg-navy/30 border border-white/5 p-8 md:p-12 rounded-sm max-w-xl mx-auto h-[400px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
                {!isFinished ? (
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-8"
                    >
                        <div className="flex justify-between items-end border-b border-white/10 pb-4">
                            <span className="text-[10px] uppercase tracking-widest text-gold">Question {step + 1} / {QUESTIONS.length}</span>
                            <span className="font-serif text-2xl text-white/10">{String(step + 1).padStart(2, '0')}</span>
                        </div>

                        <h3 className="font-serif text-2xl text-paper">{QUESTIONS[step].text}</h3>

                        <div className="space-y-3">
                            {QUESTIONS[step].options.map((opt, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleAnswer(opt.score)}
                                    className="w-full text-left p-4 bg-white/5 hover:bg-gold/20 hover:border-gold/50 border border-transparent transition-all rounded-sm flex justify-between items-center group"
                                >
                                    <span className="font-sans text-sm text-paper/80">{opt.label}</span>
                                    <ChevronRight size={16} className="text-white/20 group-hover:text-gold" />
                                </button>
                            ))}
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center space-y-6"
                    >
                        <span className="text-gold text-xs uppercase tracking-widest">Assessment Complete</span>
                        <h3 className="font-serif text-4xl text-paper">{getResult().tier}</h3>
                        <div className="w-24 h-24 rounded-full border-4 border-gold flex items-center justify-center mx-auto text-3xl font-serif text-white">
                            {totalScore}
                        </div>
                        <p className="font-sans text-paper/60 leading-relaxed max-w-sm mx-auto">
                            {getResult().desc}
                        </p>
                        <button onClick={resetQuiz} className="flex items-center gap-2 mx-auto text-xs uppercase tracking-widest text-paper/40 hover:text-white mt-8">
                            <RefreshCw size={12} /> restart assessment
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
