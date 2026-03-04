"use client"

import Link from "next/link"
import Image from "next/image"
import { Linkedin, Twitter, Instagram, Mail, Globe, ArrowUpRight } from "lucide-react"

const footerLinks = {
    Company: [
        { name: "About Us", href: "#" },
        { name: "Careers", href: "#" },
        { name: "Blog", href: "#" },
        { name: "Contact", href: "#contact" },
    ],
    Services: [
        { name: "IT Staffing", href: "#services" },
        { name: "AI Agents & Chatbots", href: "#services" },
        { name: "Website Development", href: "#services" },
        { name: "Automation Solutions", href: "#services" },
    ],
    Legal: [
        { name: "Privacy Policy", href: "#" },
        { name: "Terms of Service", href: "#" },
    ],
}

const socials = [
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
]

export default function Footer() {
    return (
        <footer className="bg-slate-950 text-slate-400 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <div className="relative w-36 h-10 mb-5">
                            <Image
                                src="/logo.png"
                                alt="Idyllic Services"
                                fill
                                className="object-contain object-left"
                            />
                        </div>
                        <p className="text-sm leading-relaxed mb-6 max-w-xs">
                            A modern staffing and technology solutions company helping businesses hire top talent and
                            build intelligent digital systems — from AI to automation.
                        </p>
                        {/* Socials */}
                        <div className="flex items-center gap-3">
                            {socials.map(({ icon: Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#007074]/20 hover:text-[#00c4cc] border border-white/10 flex items-center justify-center transition-all"
                                >
                                    <Icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h4 className="text-white font-semibold text-sm mb-4">{category}</h4>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-sm hover:text-white hover:translate-x-0.5 transition-all inline-block"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Contact Row */}
                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex flex-col sm:flex-row items-center gap-6 text-sm">
                        <a
                            href="mailto:info@idyllicservices.in"
                            className="flex items-center gap-2 hover:text-white transition-colors"
                        >
                            <Mail size={14} className="text-[#007074]" />
                            info@idyllicservices.in
                        </a>
                        <a
                            href="https://idyllicservices.in"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 hover:text-white transition-colors"
                        >
                            <Globe size={14} className="text-[#007074]" />
                            idyllicservices.in
                            <ArrowUpRight size={12} />
                        </a>
                    </div>
                    <p className="text-xs text-slate-600">
                        © {new Date().getFullYear()} Idyllic Services Pvt. Ltd. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}
