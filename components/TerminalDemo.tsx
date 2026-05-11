"use client";

import { useEffect, useState } from "react";

const TABLE_LINES = [
  "┌─────────────────────────────────────────────────────────────────────────────┐",
  "│ Model               │ Provider  │    Input │   Output │    Total │     Cost │",
  "├─────────────────────────────────────────────────────────────────────────────┤",
  "│ claude-sonnet-4-6   │ Anthropic │     1.0K │      500 │     1.5K │  $0.0105 │",
  "│ gpt-4o              │ OpenAI    │     2.0K │      800 │     2.8K │  $0.0130 │",
  "│ gemini-1.5-flash    │ Google    │     5.0K │     1.2K │     6.2K │  $0.0008 │",
  "├─────────────────────────────────────────────────────────────────────────────┤",
  "│ TOTAL               │           │     8.0K │     2.5K │    10.5K │  $0.0243 │",
  "└─────────────────────────────────────────────────────────────────────────────┘",
];

const CODE_LINES = [
  { text: "const { meter } = require('ai-token-cost-meter');", color: "#e0e0f0" },
  { text: "", color: "" },
  { text: "meter.track('claude-sonnet-4-6', 1000, 500);", color: "#e0e0f0" },
  { text: "meter.track('gpt-4o', 2000, 800);", color: "#e0e0f0" },
  { text: "meter.track('gemini-1.5-flash', 5000, 1200);", color: "#e0e0f0" },
  { text: "", color: "" },
  { text: "meter.report();", color: "#22c55e" },
];

function colorLine(line: string, idx: number): React.ReactNode {
  if (idx === 0 || idx === 2 || idx === 6 || idx === 8) {
    return <span className="text-[#2a2a3a]">{line}</span>;
  }
  if (idx === 1) {
    return <span className="text-[#8080a0]">{line}</span>;
  }
  if (idx === 7) {
    return (
      <span>
        <span className="text-[#8080a0]">{line.slice(0, 23)}</span>
        <span className="text-[#f0f0f6]">{line.slice(23, 60)}</span>
        <span className="text-[#22c55e] font-semibold">{line.slice(60)}</span>
      </span>
    );
  }

  const providerColors: Record<string, string> = {
    Anthropic: "#f97316",
    OpenAI: "#3b82f6",
    Google: "#22c55e",
  };

  let colored = line;
  for (const [provider, color] of Object.entries(providerColors)) {
    if (line.includes(provider)) {
      const parts = line.split(provider);
      return (
        <span>
          <span className="text-[#8080a0]">{parts[0]}</span>
          <span style={{ color }}>{provider}</span>
          <span className="text-[#f0f0f6]">{parts[1]}</span>
        </span>
      );
    }
  }
  return <span className="text-[#f0f0f6]">{colored}</span>;
}

export default function TerminalDemo() {
  const [visibleCode, setVisibleCode] = useState(0);
  const [showTable, setShowTable] = useState(false);
  const [visibleTable, setVisibleTable] = useState(0);

  useEffect(() => {
    let i = 0;
    const codeTimer = setInterval(() => {
      i++;
      setVisibleCode(i);
      if (i >= CODE_LINES.length) {
        clearInterval(codeTimer);
        setTimeout(() => setShowTable(true), 300);
      }
    }, 180);
    return () => clearInterval(codeTimer);
  }, []);

  useEffect(() => {
    if (!showTable) return;
    let j = 0;
    const tableTimer = setInterval(() => {
      j++;
      setVisibleTable(j);
      if (j >= TABLE_LINES.length) clearInterval(tableTimer);
    }, 60);
    return () => clearInterval(tableTimer);
  }, [showTable]);

  return (
    <div className="terminal-glow rounded-xl overflow-hidden bg-[#0d0d14] border border-[#1c1c28] w-full">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#0a0a10] border-b border-[#1c1c28]">
        <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs text-[#4a4a6a] font-mono">node index.js</span>
      </div>

      {/* Code body */}
      <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto">
        {CODE_LINES.slice(0, visibleCode).map((line, i) => (
          <div key={i} className="flex items-start gap-3">
            <span className="text-[#2a2a3a] select-none w-4 text-right shrink-0">
              {i + 1}
            </span>
            <span style={{ color: line.color || "transparent" }}>
              {line.text || " "}
            </span>
          </div>
        ))}

        {/* Cursor while typing */}
        {visibleCode < CODE_LINES.length && (
          <div className="flex items-start gap-3">
            <span className="text-[#2a2a3a] select-none w-4 text-right shrink-0">
              {visibleCode + 1}
            </span>
            <span className="inline-block w-2 h-4 bg-green-500 animate-blink" />
          </div>
        )}

        {/* Table output */}
        {showTable && (
          <div className="mt-4 pt-4 border-t border-[#1c1c28]">
            <div className="text-[#4a4a6a] text-xs mb-2"># output</div>
            {TABLE_LINES.slice(0, visibleTable).map((line, i) => (
              <div key={i} className="whitespace-pre leading-snug">
                {colorLine(line, i)}
              </div>
            ))}
            {visibleTable < TABLE_LINES.length && (
              <span className="inline-block w-2 h-3.5 bg-green-500 animate-blink" />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
