"use client"

import React, { useEffect, useRef, useState, useCallback } from "react"
import { motion, useInView } from "framer-motion"
import { Trophy, Users, Globe, Cpu } from "lucide-react"

const stats = [
    { icon: Trophy, value: 100, suffix: "+", label: "Companies Served", desc: "Across multiple industries" },
    { icon: Users, value: 500, suffix: "+", label: "Professionals Placed", desc: "Verified experts" },
    { icon: Globe, value: 10, suffix: "+", label: "Industries Covered", desc: "Globally & locally" },
    { icon: Cpu, value: 500, suffix: "K+", label: "Talent Community", desc: "Verified professionals" },
]

function AnimatedCounter({ target, suffix, isActive }: { target: number; suffix: string; isActive: boolean }) {
    const [count, setCount] = useState(0)

    useEffect(() => {
        if (!isActive) return
        let start = 0
        const duration = 2000
        const step = 16
        const increment = target / (duration / step)
        const timer = setInterval(() => {
            start += increment
            if (start >= target) {
                setCount(target)
                clearInterval(timer)
            } else {
                setCount(Math.floor(start))
            }
        }, step)
        return () => clearInterval(timer)
    }, [target, isActive])

    return (
        <span>
            {count}
            {suffix}
        </span>
    )
}

export default function WhyUs() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })

    return (
        <section id="why-us" className="py-24 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#007074]/50 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#F58220]/30 to-transparent" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#007074]/5 blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-6" ref={ref}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 bg-[#007074]/20 text-[#00c4cc] px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border border-[#007074]/30">
                        <Trophy size={14} />
                        Why Choose Us
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-5">
                        Numbers That{" "}
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00c4cc] to-[#F58220]">
                            Speak Louder
                        </span>
                    </h2>
                    <p className="text-slate-400 text-lg max-w-xl mx-auto">
                        Our track record reflects our commitment to quality, speed, and lasting partnerships.
                    </p>
                </motion.div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:border-[#007074]/50 hover:bg-white/8 transition-all duration-300 group"
                        >
                            <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#007074]/30 to-[#F58220]/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <stat.icon size={22} className="text-[#00c4cc]" />
                            </div>
                            <div className="text-3xl md:text-4xl font-black text-white mb-1">
                                <AnimatedCounter target={stat.value} suffix={stat.suffix} isActive={isInView} />
                            </div>
                            <div className="text-sm font-semibold text-slate-200 mb-1">{stat.label}</div>
                            <div className="text-xs text-slate-500">{stat.desc}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Feature List */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                    {[
                        {
                            title: "AI-Driven Matching",
                            desc: "Our proprietary AI scores candidates on skills, culture, and experience — eliminating guesswork.",
                            color: "from-[#007074] to-[#00898e]",
                        },
                        {
                            title: "24-Hour Turnaround",
                            desc: "From initial brief to shortlisted candidates in less than a working day. No delays.",
                            color: "from-[#F58220] to-[#FF9F43]",
                        },
                        {
                            title: "End-to-End Partner",
                            desc: "Whether it's a developer, AI system, or full website — we're your single-window solution.",
                            color: "from-[#004AAD] to-[#007074]",
                        },
                    ].map((card, i) => (
                        <div
                            key={card.title}
                            className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/8 transition-all"
                        >
                            <div className={`w-1 h-8 bg-gradient-to-b ${card.color} rounded-full mb-4`} />
                            <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">{card.desc}</p>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
