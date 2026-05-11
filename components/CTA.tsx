"use client";

import { useState } from "react";
import { Copy, Check, ArrowRight } from "lucide-react";

export default function CTA() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText("npm install ai-token-cost-meter");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[500px] h-[300px] bg-green-500/6 rounded-full blur-3xl" />
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 mb-6">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
          <span className="text-xs font-medium text-green-400">Free · Open Source · MIT</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-bold text-[#f0f0f6] mb-4 leading-tight">
          Start tracking your{" "}
          <span className="gradient-text">AI spend</span> today.
        </h2>
        <p className="text-[#8080a0] text-lg mb-10 max-w-xl mx-auto">
          Two lines of code. No config. No account. Just real numbers.
        </p>

        {/* Install command */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-md mx-auto">
          <div
            className="flex items-center gap-3 flex-1 bg-[#0d0d14] border border-[#1c1c28] rounded-xl px-4 py-3 cursor-pointer hover:border-[#2a2a3a] transition-all group"
            onClick={copy}
          >
            <span className="text-[#4a4a6a] font-mono text-sm">$</span>
            <span className="font-mono text-sm text-[#f0f0f6] flex-1 text-left">
              npm install ai-token-cost-meter
            </span>
            <button className="text-[#4a4a6a] group-hover:text-green-400 transition-colors">
              {copied ? (
                <Check size={15} className="text-green-400" />
              ) : (
                <Copy size={15} />
              )}
            </button>
          </div>
          <a
            href="https://www.npmjs.com/package/ai-token-cost-meter"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-green-500 hover:bg-green-400 text-white font-semibold text-sm transition-all shadow-lg shadow-green-500/20 hover:shadow-green-500/30 whitespace-nowrap"
          >
            View on npm
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
