"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Why Us", href: "#why-us" },
    { name: "Technology", href: "#technology" },
    { name: "Process", href: "#process" },
    { name: "Contact", href: "#contact" },
]

export default function Navbar() {
    const [isOpen, setIsOpen] = React.useState(false)
    const [scrolled, setScrolled] = React.useState(false)

    React.useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                scrolled
                    ? "bg-white/80 backdrop-blur-xl border-b border-slate-200/80 py-3 shadow-sm"
                    : "bg-transparent py-5"
            )}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="relative w-44 h-12 flex-shrink-0">
                    <Image
                        src="/logo.png"
                        alt="Idyllic Services"
                        fill
                        className="object-contain object-left"
                        priority
                    />
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "text-sm font-medium transition-colors relative group",
                                scrolled ? "text-slate-700 hover:text-[#007074]" : "text-slate-800 hover:text-[#007074]"
                            )}
                        >
                            {link.name}
                            <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#007074] transition-all duration-300 group-hover:w-full rounded-full" />
                        </Link>
                    ))}
                </div>

                <div className="hidden md:flex items-center gap-3">
                    <Link
                        href="#contact"
                        className="text-sm font-medium text-slate-700 hover:text-[#007074] transition-colors px-4 py-2"
                    >
                        Book a Consultation
                    </Link>
                    <Link
                        href="#contact"
                        className="bg-gradient-to-r from-[#007074] to-[#005a5e] hover:from-[#005a5e] hover:to-[#007074] text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg shadow-[#007074]/25 hover:shadow-[#007074]/40 hover:scale-105"
                    >
                        Get Started
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    id="mobile-menu-toggle"
                    className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="md:hidden overflow-hidden bg-white border-t border-slate-200"
                    >
                        <div className="flex flex-col p-6 gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-base font-medium text-slate-700 hover:text-[#007074] transition-colors py-1"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-2 flex flex-col gap-3">
                                <Link
                                    href="#contact"
                                    onClick={() => setIsOpen(false)}
                                    className="bg-gradient-to-r from-[#007074] to-[#005a5e] text-white px-6 py-3 rounded-xl text-center font-semibold"
                                >
                                    Get Started
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    )
}
