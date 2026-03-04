import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Idyllic Services — Staffing & Technology Solutions",
  description:
    "Idyllic Services is a modern staffing and technology solutions company. We provide talent acquisition, IT staffing, AI agents, chatbot development, website development, and automation solutions.",
  keywords: [
    "IT staffing",
    "AI agents",
    "chatbot development",
    "website development",
    "automation solutions",
    "talent acquisition",
    "Idyllic Services",
  ],
  openGraph: {
    title: "Idyllic Services — Powering Businesses with Talent & Technology",
    description:
      "We connect companies with exceptional talent and build intelligent digital solutions — from staffing to AI-powered automation.",
    url: "https://idyllicservices.in",
    siteName: "Idyllic Services",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  )
}
