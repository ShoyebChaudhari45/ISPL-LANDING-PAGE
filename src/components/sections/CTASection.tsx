"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, MessageCircle } from "lucide-react"

export default function CTASection() {
    return (
        <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950 relative overflow-hidden">
            {/* Decoration */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#007074]/50 to-transparent" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#007074]/10 to-[#F58220]/5 blur-3xl" />
                <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#F58220]/5 blur-3xl" />
            </div>

            <div className="max-w-4xl mx-auto px-6 text-center relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
                        The Future Belongs to
                        <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00c4cc] to-[#F58220]">
                            Businesses That Move First.
                        </span>
                    </h2>

                    <p className="text-slate-400 text-xl mb-12 leading-relaxed max-w-xl mx-auto">
                        Don&apos;t wait for your competitors to adopt AI. Let Idyllic build your intelligent advantage today.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            id="cta-talk-expert"
                            href="#contact"
                            className="group flex items-center gap-2 bg-gradient-to-r from-[#007074] to-[#005a5e] hover:from-[#005a5e] hover:to-[#007074] text-white px-8 py-4 rounded-full font-semibold transition-all shadow-2xl shadow-[#007074]/30 hover:shadow-[#007074]/50 hover:scale-105 text-base"
                        >
                            <MessageCircle size={16} />
                            Start Your Transformation
                        </Link>
                        <Link
                            id="cta-start-project"
                            href="#contact"
                            className="group flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/30 px-8 py-4 rounded-full font-semibold transition-all hover:scale-105 text-base backdrop-blur-sm"
                        >
                            Book Free AI Strategy
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
