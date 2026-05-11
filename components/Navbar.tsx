"use client";

import { useState, useEffect } from "react";
import { Package, GitBranch, ExternalLink } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#07070b]/90 backdrop-blur-xl border-b border-[#1c1c28]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shadow-lg group-hover:shadow-green-500/30 transition-shadow">
            <Package size={16} className="text-white" />
          </div>
          <span className="font-semibold text-[#f0f0f6] tracking-tight">
            ai-token-cost-meter
          </span>
        </a>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "Features", href: "#features" },
            { label: "Quick Start", href: "#quickstart" },
            { label: "API", href: "#api" },
            { label: "Providers", href: "#providers" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-sm text-[#8080a0] hover:text-[#f0f0f6] transition-colors"
            >
              {label}
            </a>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <a
            href="https://www.npmjs.com/package/ai-token-cost-meter"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 text-xs text-[#8080a0] hover:text-[#f0f0f6] transition-colors"
          >
            <ExternalLink size={13} />
            npm
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111118] border border-[#1c1c28] text-sm text-[#8080a0] hover:text-[#f0f0f6] hover:border-[#2a2a3a] transition-all"
          >
            <GitBranch size={14} />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
