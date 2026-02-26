"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { MoveRight, ChevronDown } from "lucide-react";

const beats = [
    {
        title: "Engineered for balance.",
        description: "Twin-turbo V6 paired with three electric motors for instantaneous response. Mid-engine architecture and carbon-fiber rigidity deliver surgical precision.",
        align: "left" as const,
    },
    {
        title: "Hybrid System.",
        points: [
            "Instant torque from electric acceleration.",
            "Advanced torque vectoring for unmatched cornering.",
            "Combustion and electric power, perfectly synchronized."
        ],
        align: "right" as const,
    },
    {
        title: "Aerodynamics.",
        description: "Carbon-fiber bodywork sculpted for downforce and stability. Precision suspension geometry tuned for track and road.",
        align: "left" as const,
    },
    {
        title: "Performance, Redefined.",
        subtitle: "Acura NSX. Where innovation meets instinct.",
        cta: "Discover the NSX",
        align: "center" as const,
    }
];

export function StoryBeats() {
    return (
        <div className="relative z-30">
            {/* HERO LANDING SECTION */}
            <section className="h-screen flex flex-col items-center justify-center pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-auto mb-12 flex flex-col items-center gap-4"
                >
                    <span className="text-[10px] uppercase tracking-[0.6em] text-white/40 font-bold">Scroll to Reveal</span>
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    >
                        <ChevronDown className="w-5 h-5 text-white/20" />
                    </motion.div>
                </motion.div>
            </section>

            {/* STORIES */}
            {beats.map((beat, index) => (
                <section
                    key={index}
                    className="h-screen flex items-center px-12 md:px-24"
                >
                    <div className="w-full max-w-7xl mx-auto grid grid-cols-12 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 80 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, margin: "-10%" }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                            className={`
                                col-span-12 md:col-span-5 flex flex-col justify-center
                                ${beat.align === "center" ? "md:col-start-4 md:col-span-6 items-center text-center" :
                                    beat.align === "right" ? "md:col-start-8 items-end text-right" : "items-start"
                                }`}
                        >
                            {beat.title && (
                                <h2 className="text-4xl md:text-7xl font-black tracking-tighter text-white mb-6 text-gradient uppercase">
                                    {beat.title}
                                </h2>
                            )}
                            {beat.subtitle && (
                                <h3 className="text-lg md:text-xl font-medium text-white/40 mb-8 tracking-[0.2em] uppercase italic">
                                    {beat.subtitle}
                                </h3>
                            )}
                            {beat.description && (
                                <p className="text-base md:text-xl text-white/50 leading-relaxed font-light max-w-lg">
                                    {beat.description}
                                </p>
                            )}
                            {beat.points && (
                                <ul className="space-y-6">
                                    {beat.points.map((point, i) => (
                                        <li key={i} className="flex items-center gap-4 text-white/50 text-base md:text-xl font-light">
                                            <span className="w-2 h-2 rounded-full border border-white/20" />
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            )}
                            {beat.cta && (
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="mt-12 flex items-center gap-6 text-[10px] font-bold tracking-[0.4em] uppercase group pointer-events-auto"
                                >
                                    <span className="accent-gradient-text font-black">{beat.cta}</span>
                                    <div className="w-16 h-[1px] bg-white/10 group-hover:bg-acura-red transition-all duration-500 relative overflow-hidden">
                                        <motion.div
                                            className="absolute inset-0 accent-gradient"
                                            initial={{ x: "-100%" }}
                                            whileHover={{ x: "0%" }}
                                            transition={{ duration: 0.3 }}
                                        />
                                    </div>
                                    <MoveRight className="w-4 h-4 text-white/20 group-hover:text-acura-red transition-colors" />
                                </motion.button>
                            )}
                        </motion.div>
                    </div>
                </section>
            ))}
        </div>
    );
}
