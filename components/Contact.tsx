"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const socials = [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/k-raj-mallik-486920386", color: "hover:text-blue-400", border: "hover:border-blue-500/50" },
    { name: "Instagram", href: "https://www.instagram.com/rajmallikkodati/", color: "hover:text-pink-400", border: "hover:border-pink-500/50" },
    { name: "Medium", href: "https://medium.com/@rajmallik", color: "hover:text-white", border: "hover:border-white/50" },
    { name: "X (Twitter)", href: "https://x.com/Rajmall69080454", color: "hover:text-sky-400", border: "hover:border-sky-500/50" },
];

export default function Contact() {
    return (
        <section id="contact" className="relative z-20 w-full bg-[#0a0a0a] py-32 px-6 border-t border-white/5">
            <div className="container mx-auto max-w-4xl">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="relative rounded-3xl overflow-hidden border border-white/5 bg-white/[0.02] backdrop-blur-2xl shadow-[0_0_80px_-40px_rgba(255,255,255,0.1)] p-8 md:p-16 text-center"
                >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

                    <header className="mb-12">
                        <div className="flex justify-center mb-6">
                            <span className="text-[10px] font-mono tracking-[0.3em] text-gray-500 uppercase">
                         /// CONNECTION_PORT
                            </span>
                        </div>
                        <h3 className="text-4xl md:text-5xl font-light text-white mb-4 tracking-tight">
                            Contact
                        </h3>
                        <p className="text-lg text-gray-400 font-light">
                            Prefer direct communication via social channels.
                        </p>
                    </header>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {socials.map((social) => (
                            <Link
                                key={social.name}
                                href={social.href}
                                target="_blank"
                                className={`
                        group relative p-6 rounded-xl border border-white/5 bg-black/40 
                        backdrop-blur-sm transition-all duration-300
                        ${social.border}
                        hover:bg-white/5 hover:-translate-y-1
                     `}
                            >
                                <div className="flex items-center justify-between">
                                    <span className={`text-lg font-medium text-gray-300 transition-colors ${social.color}`}>
                                        {social.name}
                                    </span>
                                    <span className="text-xs text-gray-600 font-mono group-hover:text-white/50 transition-colors">
                                        ↗
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="mt-16 flex justify-center">
                        <div className="flex items-center gap-2 text-[10px] font-mono text-gray-600 tracking-widest">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                            STATUS: OPEN_TO_CONNECT
                        </div>
                    </div>

                </motion.div>

                <div className="mt-24 text-center">
                    <p className="text-white/20 text-xs font-mono tracking-widest">
                        © 2026 RAJ MALLIK // TERMINAL END
                    </p>
                </div>

            </div>
        </section>
    );
}
