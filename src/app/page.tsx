import Navbar from "@/components/sections/Navbar"
import Hero from "@/components/sections/Hero"
import TrustSection from "@/components/sections/TrustSection"
import ServicesSection from "@/components/sections/ServicesSection"
import WhyUs from "@/components/sections/WhyUs"
import TechnologySection from "@/components/sections/TechnologySection"
import ProcessSection from "@/components/sections/ProcessSection"
import ContactForm from "@/components/sections/ContactForm"
import CTASection from "@/components/sections/CTASection"
import Footer from "@/components/sections/Footer"

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustSection />
      <ServicesSection />
      <WhyUs />
      <TechnologySection />
      <ProcessSection />
      <ContactForm />
      <CTASection />
      <Footer />
    </main>
  )
}
