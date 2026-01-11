"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const navItems = [
    { name: "Home", href: "#home" },
    { name: "Work", href: "#work" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    return (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8, type: "spring", bounce: 0.3 }}
                className="
          flex items-center gap-1 px-2 py-2
          rounded-full
          bg-white/5 backdrop-blur-2xl
          border border-white/10
          shadow-[0_8px_32px_0_rgba(0,0,0,0.36),inset_0_1px_0_0_rgba(255,255,255,0.1)]
        "
            >
                {navItems.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className="
              relative px-5 py-2.5 rounded-full
              text-sm font-medium text-white/80
              transition-all duration-300
              hover:bg-white/10 hover:text-white
              hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]
            "
                    >
                        {item.name}
                    </Link>
                ))}
            </motion.nav>
        </div>
    );
}
