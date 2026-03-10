"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { Send, CheckCircle2, User, Mail, Building2, MessageSquare, ChevronDown } from "lucide-react"

const services = [
    "AI-Enabled Websites",
    "AI Chatbots & Voice Agents",
    "Autonomous AI Agents",
    "Multi-Agent Systems",
    "AI Workflow Automation",
    "AI Consulting & Strategy",
    "Other",
]

export default function ContactForm() {
    const [submitted, setSubmitted] = useState(false)
    const [loading, setLoading] = useState(false)
    const [form, setForm] = useState({
        name: "", email: "", company: "", service: "", message: ""
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        await new Promise((r) => setTimeout(r, 1500))
        setLoading(false)
        setSubmitted(true)
    }

    const fields = [
        { key: "name", label: "Full Name", icon: User, type: "text", placeholder: "John Smith" },
        { key: "email", label: "Email Address", icon: Mail, type: "email", placeholder: "john@company.com" },
        { key: "company", label: "Company Name", icon: Building2, type: "text", placeholder: "Acme Corp" },
    ] as const

    return (
        <section id="contact" className="py-24 bg-gradient-to-b from-white to-slate-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 bg-[#007074]/10 text-[#007074] px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
                            <MessageSquare size={14} />
                            Get In Touch
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
                            Let&apos;s architect your{" "}
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#007074] to-[#F58220]">
                                AI advantage.
                            </span>
                        </h2>
                        <p className="text-slate-500 text-lg mb-10 leading-relaxed">
                            Our team will review your business goals and deliver a tailored 90-day AI transformation roadmap — completely free.
                        </p>

                        <div className="space-y-6">
                            {[
                                { title: "Fast Response", desc: "We respond within 2 hours during business days" },
                                { title: "No Commitment", desc: "Initial consultation is completely free" },
                                { title: "Tailored Solutions", desc: "Every engagement is customized to your needs" },
                            ].map((item) => (
                                <div key={item.title} className="flex items-start gap-4">
                                    <div className="w-6 h-6 rounded-full bg-[#007074]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <CheckCircle2 size={14} className="text-[#007074]" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-slate-800">{item.title}</div>
                                        <div className="text-slate-500 text-sm">{item.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Contact Details */}
                        <div className="mt-10 pt-8 border-t border-slate-100 space-y-2">
                            <p className="text-slate-500 text-sm">
                                📧 <a href="mailto:info@idyllicservices.in" className="text-[#007074] hover:underline">info@idyllicservices.in</a>
                            </p>
                            <p className="text-slate-500 text-sm">
                                🌐 <a href="https://idyllicservices.in" className="text-[#007074] hover:underline">www.idyllicservices.in</a>
                            </p>
                        </div>
                    </motion.div>

                    {/* Right Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        {submitted ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-gradient-to-br from-[#007074] to-[#005a5e] rounded-3xl p-12 text-center text-white shadow-2xl"
                            >
                                <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 size={36} className="text-white" />
                                </div>
                                <h3 className="text-2xl font-black mb-3">Request Sent!</h3>
                                <p className="text-teal-100 text-base leading-relaxed">
                                    Thank you for reaching out. Our team will get back to you within 2 hours.
                                </p>
                            </motion.div>
                        ) : (
                            <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-xl shadow-slate-200/50">
                                <h3 className="text-xl font-bold text-slate-900 mb-6">Book Free AI Strategy Session</h3>
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    {fields.map(({ key, label, icon: Icon, type, placeholder }) => (
                                        <div key={key}>
                                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">{label}</label>
                                            <div className="relative">
                                                <Icon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                                <input
                                                    id={`contact-${key}`}
                                                    type={type}
                                                    required
                                                    placeholder={placeholder}
                                                    value={form[key]}
                                                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                                                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#007074] focus:ring-2 focus:ring-[#007074]/10 text-slate-800 text-sm transition-all placeholder:text-slate-300"
                                                />
                                            </div>
                                        </div>
                                    ))}

                                    {/* Service Select */}
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Service Required</label>
                                        <div className="relative">
                                            <select
                                                id="contact-service"
                                                required
                                                value={form.service}
                                                onChange={(e) => setForm({ ...form, service: e.target.value })}
                                                className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#007074] focus:ring-2 focus:ring-[#007074]/10 text-slate-800 text-sm transition-all appearance-none bg-white"
                                            >
                                                <option value="" disabled>Select a service…</option>
                                                {services.map((s) => (
                                                    <option key={s} value={s}>{s}</option>
                                                ))}
                                            </select>
                                            <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                                        </div>
                                    </div>

                                    {/* Message */}
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Message</label>
                                        <div className="relative">
                                            <MessageSquare size={16} className="absolute left-4 top-4 text-slate-400" />
                                            <textarea
                                                id="contact-message"
                                                required
                                                rows={4}
                                                placeholder="Tell us about your project or hiring needs…"
                                                value={form.message}
                                                onChange={(e) => setForm({ ...form, message: e.target.value })}
                                                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#007074] focus:ring-2 focus:ring-[#007074]/10 text-slate-800 text-sm transition-all placeholder:text-slate-300 resize-none"
                                            />
                                        </div>
                                    </div>

                                    <motion.button
                                        id="contact-submit"
                                        type="submit"
                                        disabled={loading}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#007074] to-[#005a5e] hover:from-[#005a5e] hover:to-[#007074] text-white py-4 rounded-xl font-semibold text-sm transition-all shadow-lg shadow-[#007074]/25 disabled:opacity-70"
                                    >
                                        {loading ? (
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        ) : (
                                            <>
                                                <Send size={15} />
                                                Submit for Free AI Strategy Session
                                            </>
                                        )}
                                    </motion.button>
                                </form>
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
