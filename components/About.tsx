"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
    return (
        <section id="about" className="relative z-20 w-full bg-[#0a0a0a] py-32 px-6">
            <div className="container mx-auto max-w-6xl">

                {/* Main Card */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="relative rounded-3xl overflow-hidden border border-white/5 bg-white/[0.02] backdrop-blur-2xl shadow-[0_0_100px_-20px_rgba(59,130,246,0.1)] p-8 md:p-16 grid md:grid-cols-2 gap-16 items-center"
                >

                    {/* Left: Copy */}
                    <div className="space-y-12 relative z-10">
                        <header>
                            <div className="flex items-center gap-4 mb-6">
                                <span className="text-[10px] font-mono tracking-[0.3em] text-cyan-400/80 uppercase">
                                    Systems · Growth · Execution
                                </span>
                                <div className="h-px w-12 bg-gradient-to-r from-cyan-500/50 to-transparent"></div>
                            </div>
                            <h3 className="text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
                                Building intelligent <br />
                                <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-500">
                                    growth engines.
                                </span>
                            </h3>
                        </header>

                        <div className="space-y-6 text-lg text-gray-400 font-light leading-relaxed">
                            <p>
                                I am a Product & Growth Operator who builds clear, scalable SaaS systems.
                                I don’t just manage products; I engineer the entire engine behind them—connecting
                                complex technology to seamless user experiences in fintech and retail sectors.
                            </p>

                            <p>
                                I solve adoption challenges by simplifying the complex. From digitizing
                                gold savings schemes to optimizing onboarding funnels, I design workflows that
                                remove friction and align product mechanics with real business goals.
                            </p>

                            <p>
                                My execution is data-driven and system-first. I bridge the gap between
                                analytics, content, and automation to create cohesive customer journeys.
                                I build for the non-technical owner, ensuring that every feature delivers
                                clarity and measurable impact.
                            </p>

                            <div className="pt-4 flex items-center gap-4">
                                <div className="w-1 h-full min-h-[40px] bg-gradient-to-b from-blue-500 to-cyan-400 rounded-full"></div>
                                <p className="text-white/90 text-base font-normal">
                                    I help ambitious teams move from ambiguity to execution, building sustainable
                                    growth systems that scale with precision.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Visual */}
                    <div className="relative h-full min-h-[400px] flex items-center justify-center">
                        {/* Glowing Background Mesh */}
                        <div className="absolute inset-0 bg-blue-500/10 blur-[100px] rounded-full mix-blend-screen animate-pulse"></div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
                            whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="relative w-full aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#050505]"
                        >
                            <Image
                                src="/IMG_2478.jpg"
                                alt="Raj Mallik"
                                fill
                                className="object-cover opacity-90 hover:opacity-100 transition-opacity duration-700 hover:scale-105 transform"
                            />

                            {/* Overlay Gradients */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80"></div>
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 mix-blend-overlay"></div>
                        </motion.div>
                    </div>

                </motion.div>

            </div>
        </section>
    );
}
