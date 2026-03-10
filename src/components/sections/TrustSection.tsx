"use client"

import { motion } from "framer-motion"
import { Users, Bot, Globe, Zap, Briefcase, CheckCircle2 } from "lucide-react"

const strengths = [
    { icon: Briefcase, label: "AI-Enabled Websites", desc: "Dynamic, conversion-focused websites" },
    { icon: Bot, label: "AI Chatbots & Voice Agents", desc: "24/7 intelligent support" },
    { icon: Globe, label: "Autonomous AI Agents", desc: "Self-operating business workflows" },
    { icon: Zap, label: "AI Workflow Automation", desc: "End-to-end automation at scale" },
    { icon: Users, label: "AI Consulting & Strategy", desc: "12-month transformation roadmap" },
]

export default function TrustSection() {
    return (
        <section className="py-20 bg-white relative">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 bg-[#007074]/10 text-[#007074] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
                        <CheckCircle2 size={14} />
                        Trusted Partner
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
                        We don&apos;t just add AI.{" "}
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#007074] to-[#F58220]">
                            We rebuild your digital core.
                        </span>
                    </h2>
                    <p className="text-slate-500 text-lg max-w-xl mx-auto">
                        Idyllic partners with ambitious companies to replace outdated infrastructure with intelligent, autonomous systems that learn, adapt, and grow with your business.
                    </p>
                </motion.div>

                {/* Strengths Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {strengths.map((item, i) => (
                        <motion.div
                            key={item.label}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="group relative bg-gradient-to-b from-slate-50 to-white border border-slate-100 rounded-2xl p-6 text-center hover:border-[#007074]/30 hover:shadow-xl hover:shadow-[#007074]/5 transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#007074]/10 to-[#F58220]/10 flex items-center justify-center group-hover:from-[#007074]/20 group-hover:to-[#F58220]/20 transition-all">
                                <item.icon size={24} className="text-[#007074] group-hover:scale-110 transition-transform" />
                            </div>
                            <div className="flex items-center justify-center gap-1.5 mb-1">
                                <CheckCircle2 size={12} className="text-[#007074] flex-shrink-0" />
                                <span className="font-bold text-sm text-slate-800">{item.label}</span>
                            </div>
                            <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Tagline Strip */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-12 bg-gradient-to-r from-[#007074] to-[#005a5e] rounded-2xl p-8 text-center text-white"
                >
                    <p className="text-2xl font-black tracking-tight">
                        Real AI. Real results. <span className="text-[#F58220]">Deployed in 14 days.</span>
                    </p>
                    <p className="text-teal-100 mt-2 text-sm">
                        87% support reduction. 340% more qualified leads. Average 4.8× ROI in the first 6 months.
                    </p>
                </motion.div>
            </div>
        </section>
    )
}
