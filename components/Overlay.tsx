"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Overlay() {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end end"]
    });

    // map scroll progress to opacity/y for different sections
    const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -50]);
    const opacity1 = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

    const y2 = useTransform(scrollYProgress, [0.15, 0.4, 0.5], [50, 0, -50]);
    const opacity2 = useTransform(scrollYProgress, [0.15, 0.4, 0.5], [0, 1, 0]);

    const y3 = useTransform(scrollYProgress, [0.45, 0.7, 0.8], [50, 0, -50]);
    const opacity3 = useTransform(scrollYProgress, [0.45, 0.7, 0.8], [0, 1, 0]);

    return (
        <div ref={targetRef} className="absolute top-0 left-0 w-full h-[500vh] pointer-events-none z-10">

            {/* Decorative HUD Elements - Fixed */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-8 left-8 w-4 h-4 border-l border-t border-white/20"></div>
                <div className="absolute top-8 right-8 w-4 h-4 border-r border-t border-white/20"></div>
                <div className="absolute bottom-8 left-8 w-4 h-4 border-l border-b border-white/20"></div>
                <div className="absolute bottom-8 right-8 w-4 h-4 border-r border-b border-white/20"></div>

                <div className="absolute top-1/2 left-6 w-px h-24 bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>
                <div className="absolute top-1/2 right-6 w-px h-24 bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>
            </div>

            {/* Section 1 */}
            <div className="sticky top-0 h-screen flex items-center justify-center">
                <motion.div style={{ y: y1, opacity: opacity1 }} className="text-center relative">
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-[10px] uppercase font-mono tracking-[0.4em] text-gray-500">
                        Identity_verified
                    </div>
                    <h1 className="text-7xl md:text-9xl font-bold tracking-tighter text-white mix-blend-difference mb-4">
                        Raj Mallik
                    </h1>
                    <div className="flex items-center justify-center gap-4">
                        <div className="h-px w-12 bg-white/30"></div>
                        <p className="text-xl md:text-2xl text-gray-300 font-light tracking-widest uppercase font-mono">
                            Saas & Growth
                        </p>
                        <div className="h-px w-12 bg-white/30"></div>
                    </div>
                </motion.div>
            </div>

            {/* Section 2 */}
            <div className="sticky top-0 h-screen flex items-center justify-start container mx-auto px-6 max-w-6xl">
                <motion.div style={{ y: y2, opacity: opacity2 }} className="max-w-3xl relative">
                    <div className="absolute -left-12 top-0 h-full w-px bg-purple-500/20 hidden md:block"></div>
                    <div className="text-xs font-mono text-purple-400 mb-4 tracking-widest">
               /// MISSION_STATEMENT
                    </div>
                    <h2 className="text-5xl md:text-7xl font-light leading-tight text-white mb-6">
                        I build digital <br />
                        <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-white">
                            experiences.
                        </span>
                    </h2>
                    <p className="text-lg text-gray-400 max-w-md border-l border-white/10 pl-6">
                        Transforming complex systems into intuitive, high-growth products.
                    </p>
                </motion.div>
            </div>

            {/* Section 3 */}
            <div className="sticky top-0 h-screen flex items-center justify-end container mx-auto px-6 max-w-6xl">
                <motion.div style={{ y: y3, opacity: opacity3 }} className="text-right max-w-3xl relative">
                    <div className="absolute -right-12 top-0 h-full w-px bg-cyan-500/20 hidden md:block"></div>
                    <div className="text-xs font-mono text-cyan-400 mb-4 tracking-widest">
               /// CORE_PHILOSOPHY
                    </div>
                    <h2 className="text-5xl md:text-7xl font-light leading-tight text-white mb-6">
                        Bridging design <br />
                        <span className="font-bold text-transparent bg-clip-text bg-gradient-to-l from-cyan-400 to-white">
                            and engineering.
                        </span>
                    </h2>
                    <div className="flex justify-end">
                        <p className="text-lg text-gray-400 max-w-md border-r border-white/10 pr-6">
                            Execution-focused strategies for the next generation of SaaS.
                        </p>
                    </div>
                </motion.div>
            </div>

        </div>
    );
}
