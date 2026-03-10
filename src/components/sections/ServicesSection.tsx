"use client"

import { motion } from "framer-motion"
import { Users, Bot, Globe, Zap, ArrowRight } from "lucide-react"
import Link from "next/link"

const services = [
    {
        icon: Users,
        title: "AI-Enabled Websites",
        description:
            "Dynamic, conversion-focused websites that adapt in real-time using AI. Static is dead.",
        features: ["Real-time Adaptation", "Conversion-Focused", "AI-Powered"],
        gradient: "from-[#007074] to-[#00898e]",
        badge: "Most Popular",
    },
    {
        icon: Bot,
        title: "AI Chatbots & Voice Agents",
        description:
            "24/7 intelligent support that understands context, qualifies leads, and closes deals.",
        features: ["Custom Training", "Multi-platform", "24/7 Operation"],
        gradient: "from-[#F58220] to-[#FF9F43]",
        badge: "New",
    },
    {
        icon: Globe,
        title: "Autonomous AI Agents",
        description:
            "Self-operating agents that handle entire workflows — from lead nurturing to invoice processing.",
        features: ["Multi-Agent", "Workflow Handling", "Self-Operating"],
        gradient: "from-[#007074] to-[#004AAD]",
        badge: null,
    },
    {
        icon: Zap,
        title: "AI Workflow Automation",
        description:
            "End-to-end automation that removes manual work and scales without adding headcount.",
        features: ["Workflow Automation", "API Integration", "Real-time Analytics"],
        gradient: "from-[#F58220] to-[#007074]",
        badge: null,
    },
]

export default function ServicesSection() {
    return (
        <section id="services" className="py-24 bg-gradient-to-b from-slate-50 to-white">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 bg-[#F58220]/10 text-[#F58220] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
                        <Zap size={14} />
                        Our Services
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-5">
                        AI Solutions That
                        <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#007074] to-[#F58220]">
                            Deliver Results
                        </span>
                    </h2>
                    <p className="text-slate-500 text-lg max-w-xl mx-auto">
                        We don&apos;t just add AI. We rebuild your digital core with intelligent, autonomous systems that learn, adapt, and grow with your business.
                    </p>
                </motion.div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {services.map((service, i) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.12 }}
                            className="group relative bg-white border border-slate-100 rounded-3xl p-8 hover:border-transparent hover:shadow-2xl hover:shadow-slate-200/60 transition-all duration-500 overflow-hidden hover:-translate-y-1"
                        >
                            {/* Background hover gradient */}
                            <div
                                className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500 rounded-3xl`}
                            />

                            {/* Badge */}
                            {service.badge && (
                                <span className={`absolute top-6 right-6 bg-gradient-to-r ${service.gradient} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                                    {service.badge}
                                </span>
                            )}

                            {/* Icon */}
                            <div
                                className={`w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-lg transition-transform group-hover:scale-110`}
                            >
                                <service.icon size={28} className="text-white" />
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                            <p className="text-slate-500 leading-relaxed mb-6 text-sm">{service.description}</p>

                            {/* Features */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                {service.features.map((f) => (
                                    <span
                                        key={f}
                                        className="bg-slate-50 text-slate-600 text-xs font-medium px-3 py-1.5 rounded-full border border-slate-100"
                                    >
                                        {f}
                                    </span>
                                ))}
                            </div>

                            {/* Learn More */}
                            <Link
                                href="#contact"
                                className="inline-flex items-center gap-1.5 text-[#007074] font-semibold text-sm group-hover:gap-3 transition-all"
                            >
                                Learn More
                                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
