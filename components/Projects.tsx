"use client";

import { motion } from "framer-motion";

export default function Projects() {
    return (
        <section id="work" className="relative z-20 w-full bg-[#0a0a0a] py-32 px-6 md:px-12 border-t border-white/5">
            <div className="container mx-auto max-w-6xl">
                <header className="mb-24 relative">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></div>
                        <span className="text-xs font-mono tracking-[0.3em] text-purple-400/80 uppercase">
                            Case Studies
                        </span>
                    </div>
                    <h3 className="text-4xl md:text-5xl font-light text-white mb-4 tracking-tight">
                        Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500 font-medium">Work</span>
                    </h3>
                    <div className="absolute -left-20 top-0 w-px h-32 bg-gradient-to-b from-transparent via-white/10 to-transparent hidden md:block"></div>
                </header>

                <div className="space-y-32">

                    {/* Project 1: Simpo.ai */}
                    <div className="group relative grid md:grid-cols-12 gap-12 items-start text-left">
                        {/* Decoration Line */}
                        <div className="absolute left-8 md:xml:left-0 top-0 bottom-0 w-px bg-white/5 hidden md:block -ml-6"></div>

                        <div className="md:col-span-12 lg:col-span-8 relative">
                            <div className="relative rounded-3xl overflow-hidden border border-white/5 bg-white/[0.02] backdrop-blur-sm p-8 hover:bg-white/[0.04] transition-colors duration-500">
                                <header className="mb-8">
                                    <div className="flex flex-wrap gap-3 mb-6">
                                        {["SaaS", "Retail Tech", "Fintech"].map((tag, i) => (
                                            <span key={i} className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] font-mono uppercase tracking-wider text-gray-300">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <h4 className="text-3xl font-light text-white mb-2">Simpo.ai</h4>
                                    <p className="text-xl text-purple-400 font-mono">PassbookApp</p>
                                </header>

                                <div className="space-y-8">
                                    <div>
                                        <h5 className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-3 block">System Overview</h5>
                                        <p className="text-gray-400 font-light leading-relaxed">
                                            A digital gold savings platform replacing physical passbooks with a transparent, paperless ledger.
                                            Designed to bridge the trust gap between traditional jewellers and modern consumers.
                                        </p>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="p-5 rounded-xl border border-white/5 bg-black/20">
                                            <h5 className="text-xs font-mono uppercase tracking-widest text-white mb-3 flex items-center gap-2">
                                                <span className="w-1 h-1 bg-green-500 rounded-full"></span> Impact
                                            </h5>
                                            <ul className="space-y-2">
                                                {["Reduced demo drop-offs", "Simplified onboard flow", "Increased trust transparency"].map((item, i) => (
                                                    <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                                                        <span className="text-green-500/50">↗</span> {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="p-5 rounded-xl border border-white/5 bg-black/20">
                                            <h5 className="text-xs font-mono uppercase tracking-widest text-white mb-3 flex items-center gap-2">
                                                <span className="w-1 h-1 bg-purple-500 rounded-full"></span> Core Actions
                                            </h5>
                                            <ul className="space-y-2">
                                                {["User Journey Mapping", "WhatsApp Funnel Design", "GTM Strategy"].map((item, i) => (
                                                    <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                                                        <span className="text-purple-500/50">→</span> {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="md:col-span-12 lg:col-span-4 space-y-4 pt-4">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="h-px w-8 bg-white/20"></div>
                                <span className="text-xs font-mono text-gray-500">ROLE_IDENTITY</span>
                            </div>
                            <h3 className="text-2xl font-medium text-white">Product & <br />Growth</h3>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                End-to-end ownership from concept to customer acquisition. Focusing on high-intent funnels and low-friction adoption for non-tech users.
                            </p>
                        </div>
                    </div>

                    {/* Project 2: Google Ads */}
                    <div className="group relative grid md:grid-cols-12 gap-12 items-start text-left">
                        <div className="absolute left-8 md:xml:left-0 top-0 bottom-0 w-px bg-white/5 hidden md:block -ml-6"></div>

                        <div className="md:col-span-12 lg:col-span-8 relative">
                            <div className="relative rounded-3xl overflow-hidden border border-white/5 bg-white/[0.02] backdrop-blur-sm p-8 hover:bg-white/[0.04] transition-colors duration-500">
                                <header className="mb-8">
                                    <div className="flex flex-wrap gap-3 mb-6">
                                        {["Analytics", "Internal Tool", "Automation"].map((tag, i) => (
                                            <span key={i} className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] font-mono uppercase tracking-wider text-gray-300">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <h4 className="text-3xl font-light text-white mb-2">Smart Dashboard</h4>
                                    <p className="text-xl text-blue-400 font-mono">Google Ads Performance</p>
                                </header>

                                <div className="space-y-8">
                                    <div>
                                        <h5 className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-3 block">System Overview</h5>
                                        <p className="text-gray-400 font-light leading-relaxed">
                                            A centralized reporting engine connecting ad spend to business outcomes.
                                            Replaces raw metrics with actionable, insight-based summaries for stakeholders.
                                        </p>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="p-5 rounded-xl border border-white/5 bg-black/20">
                                            <h5 className="text-xs font-mono uppercase tracking-widest text-white mb-3 flex items-center gap-2">
                                                <span className="w-1 h-1 bg-blue-500 rounded-full"></span> Outcome
                                            </h5>
                                            <ul className="space-y-2">
                                                {["Faster decision speed", "Standardized reporting", "Better budget allocation"].map((item, i) => (
                                                    <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                                                        <span className="text-blue-500/50">⚡</span> {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="p-5 rounded-xl border border-white/5 bg-black/20">
                                            <h5 className="text-xs font-mono uppercase tracking-widest text-white mb-3 flex items-center gap-2">
                                                <span className="w-1 h-1 bg-cyan-500 rounded-full"></span> Logic
                                            </h5>
                                            <ul className="space-y-2">
                                                {["KPI Definition", "Report Structuring", "Intent Mapping"].map((item, i) => (
                                                    <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                                                        <span className="text-cyan-500/50">⚙</span> {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="md:col-span-12 lg:col-span-4 space-y-4 pt-4">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="h-px w-8 bg-white/20"></div>
                                <span className="text-xs font-mono text-gray-500">ROLE_IDENTITY</span>
                            </div>
                            <h3 className="text-2xl font-medium text-white">Analytics & <br />Operations</h3>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                Translating data noise into strategy. Building the feedback loops that allow marketing and product teams to iterate faster.
                            </p>
                        </div>
                    </div>

                    {/* Tools & Skills Grid */}
                    <div className="border-t border-white/5 pt-20">
                        <div className="grid md:grid-cols-2 gap-12">
                            <div className="bg-white/[0.02] border border-white/5 p-8 rounded-2xl">
                                <h5 className="text-cyan-400 font-mono uppercase text-xs tracking-[0.2em] mb-6 flex items-center gap-2">
                                    <span className="w-2 h-0.5 bg-cyan-500"></span> Tool Stack
                                </h5>
                                <div className="flex flex-wrap gap-2">
                                    {["Notion", "Canva", "Figma", "Google Ads", "Google Analytics", "WhatsApp Business"].map((tool) => (
                                        <span key={tool} className="px-3 py-2 bg-black/40 border border-white/10 rounded text-gray-300 text-sm font-light hover:border-cyan-500/50 transition-colors cursor-default">
                                            {tool}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white/[0.02] border border-white/5 p-8 rounded-2xl">
                                <h5 className="text-purple-400 font-mono uppercase text-xs tracking-[0.2em] mb-6 flex items-center gap-2">
                                    <span className="w-2 h-0.5 bg-purple-500"></span> Capabilities
                                </h5>
                                <div className="flex flex-wrap gap-2">
                                    {["Product Thinking", "Growth Strategy", "Funnel Design", "SaaS Branding", "Content Strategy", "Outreach Automation"].map((skill) => (
                                        <span key={skill} className="px-3 py-2 bg-black/40 border border-white/10 rounded text-gray-300 text-sm font-light hover:border-purple-500/50 transition-colors cursor-default">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>


            </div>
        </section>
    );
}
