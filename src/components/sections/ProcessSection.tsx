"use client"

import { motion } from "framer-motion"
import { Search, Map, Rocket, TrendingUp } from "lucide-react"

const steps = [
    {
        number: "01",
        icon: Search,
        title: "Understand Business Needs",
        description:
            "We start with a detailed discovery call to understand your goals, culture, technical requirements, and timelines.",
        color: "from-[#007074] to-[#00898e]",
    },
    {
        number: "02",
        icon: Map,
        title: "Build Strategy",
        description:
            "Our team crafts a tailored engagement plan — whether that's a hiring pipeline, AI solution architecture, or a development roadmap.",
        color: "from-[#F58220] to-[#FF9F43]",
    },
    {
        number: "03",
        icon: Rocket,
        title: "Deploy Talent / Technology",
        description:
            "We execute with speed and precision — shortlisting candidates within 24 hours or delivering your first product milestone on schedule.",
        color: "from-[#004AAD] to-[#007074]",
    },
    {
        number: "04",
        icon: TrendingUp,
        title: "Optimize & Scale",
        description:
            "Post-deployment, we monitor, iterate, and continuously optimize — ensuring long-term success and scaling as your business grows.",
        color: "from-[#007074] to-[#F58220]",
    },
]

export default function ProcessSection() {
    return (
        <section id="process" className="py-24 bg-gradient-to-b from-slate-50 to-white">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <div className="inline-flex items-center gap-2 bg-[#F58220]/10 text-[#F58220] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
                        <Rocket size={14} />
                        Our Process
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-5">
                        From Brief to{" "}
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#007074] to-[#F58220]">
                            Breakthrough
                        </span>
                    </h2>
                    <p className="text-slate-500 text-lg max-w-xl mx-auto">
                        A battle-tested four-step framework that delivers results — every time.
                    </p>
                </motion.div>

                {/* Steps */}
                <div className="relative">
                    {/* Connector Line (desktop) */}
                    <div className="hidden md:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-[#007074]/20 via-[#F58220]/40 to-[#007074]/20" />

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {steps.map((step, i) => (
                            <motion.div
                                key={step.number}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.15 }}
                                className="relative flex flex-col items-center text-center group"
                            >
                                {/* Step Dot */}
                                <div className="relative mb-6">
                                    <div
                                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300 z-10 relative`}
                                    >
                                        <step.icon size={26} className="text-white" />
                                    </div>
                                    <div
                                        className={`absolute inset-0 bg-gradient-to-br ${step.color} rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity`}
                                    />
                                </div>

                                {/* Number */}
                                <div className="text-6xl font-black text-slate-100 absolute top-0 left-1/2 -translate-x-1/2 -z-10 select-none pointer-events-none">
                                    {step.number}
                                </div>

                                <h3 className="text-lg font-bold text-slate-900 mb-3 mt-2">{step.title}</h3>
                                <p className="text-sm text-slate-500 leading-relaxed">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
