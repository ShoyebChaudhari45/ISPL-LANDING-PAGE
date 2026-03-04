"use client"

import React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Bot, Sparkles, Play } from "lucide-react"

const floatingShapes = [
    { top: "10%", left: "5%", size: 320, color: "rgba(0,112,116,0.06)", delay: 0 },
    { top: "60%", right: "3%", size: 260, color: "rgba(245,130,32,0.07)", delay: 1 },
    { top: "25%", right: "15%", size: 160, color: "rgba(0,112,116,0.05)", delay: 0.5 },
    { top: "70%", left: "10%", size: 200, color: "rgba(245,130,32,0.05)", delay: 1.5 },
]

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30 pt-24">
            {/* Background Gradient Orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#007074]/10 to-[#F58220]/5 blur-3xl" />
                <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#F58220]/8 to-[#007074]/5 blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-teal-50/50 to-orange-50/30 blur-3xl" />

                {/* Floating Animated Shapes */}
                {floatingShapes.map((shape, i) => (
                    <motion.div
                        key={i}
                        className="absolute rounded-full"
                        style={{
                            width: shape.size,
                            height: shape.size,
                            background: `radial-gradient(circle, ${shape.color}, transparent 70%)`,
                            top: shape.top,
                            left: "left" in shape ? shape.left : undefined,
                            right: "right" in shape ? shape.right : undefined,
                        }}
                        animate={{
                            y: [0, -25, 0],
                            x: [0, 10, 0],
                            scale: [1, 1.05, 1],
                        }}
                        transition={{
                            duration: 7 + i * 1.5,
                            repeat: Infinity,
                            delay: shape.delay,
                            ease: "easeInOut",
                        }}
                    />
                ))}

                {/* Grid Pattern */}
                <div
                    className="absolute inset-0 opacity-[0.02]"
                    style={{
                        backgroundImage: `linear-gradient(#007074 1px, transparent 1px), linear-gradient(90deg, #007074 1px, transparent 1px)`,
                        backgroundSize: "60px 60px",
                    }}
                />
            </div>

            <div className="relative max-w-7xl mx-auto px-6 text-center">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 bg-[#007074]/10 border border-[#007074]/20 text-[#007074] px-5 py-2 rounded-full text-sm font-semibold mb-8"
                >
                    <Sparkles size={14} className="text-[#F58220]" />
                    Staffing · AI Solutions · Technology
                    <Sparkles size={14} className="text-[#F58220]" />
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 leading-[1.05] mb-6"
                >
                    Powering Businesses
                    <br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#007074] via-[#00898e] to-[#F58220]">
                        with Talent &amp; Technology
                    </span>
                </motion.h1>

                {/* Subtext */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed"
                >
                    We connect companies with exceptional talent and build intelligent digital solutions —
                    from staffing to AI-powered automation.
                </motion.p>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
                >
                    <Link
                        id="hero-get-started"
                        href="#contact"
                        className="group flex items-center gap-2 bg-gradient-to-r from-[#007074] to-[#005a5e] hover:from-[#005a5e] hover:to-[#007074] text-white px-8 py-4 rounded-full text-base font-semibold transition-all shadow-xl shadow-[#007074]/25 hover:shadow-[#007074]/40 hover:scale-105"
                    >
                        Get Started
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link
                        id="hero-book-consultation"
                        href="#contact"
                        className="group flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 hover:border-[#007074]/30 px-8 py-4 rounded-full text-base font-semibold transition-all shadow-lg hover:shadow-xl hover:scale-105"
                    >
                        <Play size={14} className="text-[#F58220] fill-[#F58220]" />
                        Book a Consultation
                    </Link>
                </motion.div>

                {/* Stats Row */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.45 }}
                    className="flex flex-wrap items-center justify-center gap-8 md:gap-12"
                >
                    {[
                        { value: "100+", label: "Companies Served" },
                        { value: "500+", label: "Professionals Placed" },
                        { value: "10+", label: "Industries Covered" },
                        { value: "24hr", label: "Turnaround Time" },
                    ].map((stat) => (
                        <div key={stat.label} className="text-center">
                            <div className="text-2xl md:text-3xl font-black text-slate-900">{stat.value}</div>
                            <div className="text-xs text-slate-500 font-medium mt-0.5">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Floating AI Chatbot Icon */}
            <motion.div
                className="absolute bottom-12 right-8 md:right-16"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
            >
                <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="relative"
                >
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#007074] to-[#F58220] flex items-center justify-center shadow-2xl shadow-[#007074]/30">
                        <Bot size={28} className="text-white" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-white animate-pulse" />
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-3 py-1 rounded-full whitespace-nowrap font-medium">
                        AI-Powered ✨
                    </div>
                </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-6 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="w-6 h-10 rounded-full border-2 border-slate-300 flex items-center justify-center">
                    <div className="w-1.5 h-3 rounded-full bg-[#007074]" />
                </div>
            </motion.div>
        </section>
    )
}
