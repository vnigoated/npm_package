import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Providers from "@/components/Providers";
import QuickStart from "@/components/QuickStart";
import ApiReference from "@/components/ApiReference";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-[#07070b] text-[#f0f0f6]">
      <Navbar />
      <Hero />

      <div className="max-w-6xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[#1c1c28] to-transparent" />
      </div>

      <Features />

      <div className="max-w-6xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[#1c1c28] to-transparent" />
      </div>

      <Providers />

      <div className="max-w-6xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[#1c1c28] to-transparent" />
      </div>

      <QuickStart />

      <div className="max-w-6xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[#1c1c28] to-transparent" />
      </div>

      <ApiReference />

      <div className="max-w-6xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[#1c1c28] to-transparent" />
      </div>

      <CTA />

      <Footer />
    </div>
  );
}
