"use client"

import { motion } from "framer-motion"
import { BrainCircuit, MessageSquare, Bolt, Layout, Cloud, Cpu } from "lucide-react"

const technologies = [
    { icon: BrainCircuit, label: "Artificial Intelligence", color: "#007074" },
    { icon: MessageSquare, label: "Chatbot Platforms", color: "#F58220" },
    { icon: Bolt, label: "Automation Tools", color: "#007074" },
    { icon: Layout, label: "Web Platforms", color: "#004AAD" },
    { icon: Cloud, label: "Cloud Services", color: "#F58220" },
    { icon: Cpu, label: "LLM & GenAI", color: "#007074" },
]

const techBrands = [
    "OpenAI", "Anthropic", "LangChain", "Vercel AI", "Groq", "Next.js", "React", "Python", "Node.js", "Azure"
]

export default function TechnologySection() {
    return (
        <section id="technology" className="py-24 bg-white relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-[#007074]/5 blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-[#F58220]/5 blur-3xl" />
            </div>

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
                        <Cpu size={14} />
                        Technology Stack
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-5">
                        Powered by the{" "}
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#007074] to-[#F58220]">
                            Best in Class
                        </span>
                    </h2>
                    <p className="text-slate-500 text-lg max-w-xl mx-auto">
                        We leverage cutting-edge technology platforms to deliver intelligent solutions that scale.
                    </p>
                </motion.div>

                {/* Technology Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 mb-16">
                    {technologies.map((tech, i) => (
                        <motion.div
                            key={tech.label}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.08 }}
                            whileHover={{ y: -6, scale: 1.05 }}
                            className="group bg-gradient-to-b from-slate-50 to-white border border-slate-100 rounded-2xl p-6 flex flex-col items-center gap-3 hover:border-transparent hover:shadow-xl transition-all duration-300 cursor-pointer"
                            style={{
                                "--icon-color": tech.color,
                            } as React.CSSProperties}
                        >
                            <div
                                className="w-14 h-14 rounded-xl flex items-center justify-center"
                                style={{ background: `${tech.color}15` }}
                            >
                                <tech.icon size={26} style={{ color: tech.color }} />
                            </div>
                            <span className="text-xs font-semibold text-slate-600 text-center leading-tight">{tech.label}</span>
                        </motion.div>
                    ))}
                </div>

                {/* Tech Brands Scroll */}
                <div className="relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
                    <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />
                    <motion.div
                        className="flex gap-8 items-center"
                        animate={{ x: [-0, -1200] }}
                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    >
                        {[...techBrands, ...techBrands].map((brand, i) => (
                            <div
                                key={`${brand}-${i}`}
                                className="flex-shrink-0 bg-slate-50 border border-slate-100 rounded-xl px-6 py-3 text-slate-500 font-semibold text-sm whitespace-nowrap"
                            >
                                {brand}
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
