"use client";

import { useState } from "react";
import { Copy, Check, ArrowRight } from "lucide-react";
import TerminalDemo from "./TerminalDemo";

const INSTALL_CMD = "npm install ai-token-cost-meter";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(INSTALL_CMD);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden">
      {/* Background glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[200px] h-[200px] bg-blue-500/4 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl w-full mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div className="flex flex-col gap-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 w-fit">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-medium text-green-400">
                Open Source · 5 Providers · Zero Config
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.1] text-[#f0f0f6]">
              Know exactly what{" "}
              <span className="gradient-text">your AI calls</span>{" "}
              cost.
            </h1>

            {/* Subheading */}
            <p className="text-[#8080a0] text-lg leading-relaxed max-w-md">
              Real-time token cost tracking across Claude, GPT, Gemini, Llama, and more.
              Drop in two lines of code. Budget alerts, live callbacks, CSV export.
            </p>

            {/* Install command */}
            <div
              className="flex items-center gap-3 bg-[#0d0d14] border border-[#1c1c28] rounded-xl px-4 py-3 cursor-pointer hover:border-[#2a2a3a] transition-all group max-w-md"
              onClick={copy}
            >
              <span className="text-[#4a4a6a] font-mono text-sm select-none">$</span>
              <span className="font-mono text-sm text-[#f0f0f6] flex-1 select-all">
                {INSTALL_CMD}
              </span>
              <button className="shrink-0 p-1 rounded text-[#4a4a6a] group-hover:text-green-400 transition-colors">
                {copied ? <Check size={15} className="text-green-400" /> : <Copy size={15} />}
              </button>
            </div>

            {/* CTA links */}
            <div className="flex items-center gap-4 flex-wrap">
              <a
                href="#quickstart"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-500 hover:bg-green-400 text-white font-medium text-sm transition-all shadow-lg shadow-green-500/20 hover:shadow-green-500/30"
              >
                Get started
                <ArrowRight size={15} />
              </a>
              <a
                href="#api"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111118] border border-[#1c1c28] hover:border-[#2a2a3a] text-[#8080a0] hover:text-[#f0f0f6] font-medium text-sm transition-all"
              >
                View API docs
              </a>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 pt-2">
              {[
                { label: "Providers", value: "5+" },
                { label: "Models", value: "25+" },
                { label: "License", value: "MIT" },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col">
                  <span className="text-xl font-bold text-[#f0f0f6]">{value}</span>
                  <span className="text-xs text-[#4a4a6a]">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Terminal */}
          <div className="w-full lg:max-w-none">
            <TerminalDemo />
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#07070b] to-transparent pointer-events-none" />
    </section>
  );
}
