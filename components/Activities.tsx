"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const activities = [
    {
        id: 1,
        image: "/activity_code.png",
        text: "Exploring new rendering patterns for high-density data dashboards. The goal is zero-latency interactions even with 10k+ data points.",
        date: "Oct 2, 2023",
        link: "https://x.com/RajMall69080454/status/1708730302967820413?s=20"
    },
    {
        id: 2,
        image: "/activity_wireframe.png",
        text: "Blueprint for the new onboarding flow. We found that reducing choices by 40% increased conversion by 25%. Simplicity wins.",
        date: "Feb 14, 2026",
        link: "https://x.com/RajMall69080454/status/2003340145760829491?s=20"
    }
];

export default function Activities() {
    return (
        <section id="activities" className="relative z-20 w-full bg-[#0a0a0a] py-32 px-6 border-t border-white/5">
            <div className="container mx-auto max-w-6xl">

                <header className="mb-16">
                    <h3 className="text-3xl font-light text-white mb-2 tracking-tight">
                        Activities
                    </h3>
                    <p className="text-sm text-gray-500 font-mono tracking-widest uppercase">
             /// RECENT_TRANSMISSIONS
                    </p>
                </header>

                <div className="grid md:grid-cols-2 gap-8">
                    {activities.map((activity, index) => (
                        <motion.div
                            key={activity.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            viewport={{ once: true }}
                        >
                            <Link href={activity.link} target="_blank" className="group block h-full">
                                <div className="relative h-full rounded-2xl overflow-hidden border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-500/10 hover:border-white/10">

                                    {/* Image Container */}
                                    <div className="relative aspect-video w-full overflow-hidden border-b border-white/5">
                                        <Image
                                            src={activity.image}
                                            alt="Activity visual"
                                            fill
                                            className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent opacity-60"></div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-8">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500/80"></div>
                                                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">X / TWITTER</span>
                                            </div>
                                            <span className="text-[10px] font-mono text-gray-600">{activity.date}</span>
                                        </div>
                                        <p className="text-gray-300 font-light leading-relaxed text-lg group-hover:text-white transition-colors">
                                            {activity.text}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
