"use client";

import { useState } from "react";
import CodeBlock from "./CodeBlock";

const METHODS = [
  {
    name: "meter.track()",
    signature: "track(model, inputTokens, outputTokens)",
    desc: "Manually record token usage for a single API call. Looks up the model price and accumulates cost.",
    example: `meter.track('claude-sonnet-4-6', 1500, 800);
meter.track('gpt-4o', 2000, 400);`,
    returns: "void",
  },
  {
    name: "meter.trackFromResponse()",
    signature: "trackFromResponse(model, response)",
    desc: "Automatically parse token counts from an SDK response object. Supports Anthropic, OpenAI, and Gemini response shapes.",
    example: `// Anthropic
const res = await anthropic.messages.create({ ... });
meter.trackFromResponse('claude-sonnet-4-6', res);

// OpenAI
const res = await openai.chat.completions.create({ ... });
meter.trackFromResponse('gpt-4o', res);`,
    returns: "void",
  },
  {
    name: "meter.report()",
    signature: "report()",
    desc: "Prints a formatted ASCII table to stdout showing per-model and total costs for the current session.",
    example: `meter.report();
// Prints the cost breakdown table to console`,
    returns: "void",
  },
  {
    name: "meter.totalCost()",
    signature: "totalCost() → number",
    desc: "Returns the total USD cost accumulated in the current session as a JavaScript number.",
    example: `const cost = meter.totalCost();
console.log(\`Total: \$\${cost.toFixed(4)}\`);`,
    returns: "number",
  },
  {
    name: "meter.totalTokens()",
    signature: "totalTokens() → number",
    desc: "Returns the combined input + output token count across all tracked calls in the session.",
    example: `const tokens = meter.totalTokens();
console.log(\`Tokens used: \${tokens.toLocaleString()}\`);`,
    returns: "number",
  },
  {
    name: "meter.budget()",
    signature: "budget(amount)",
    desc: "Set a USD spending limit for the session. A console warning is logged whenever a tracked call causes the total to exceed the budget.",
    example: `meter.budget(1.00); // warn if spend exceeds $1.00`,
    returns: "void",
  },
  {
    name: "meter.onTrack()",
    signature: "onTrack(fn)",
    desc: "Register a callback that fires on every track() call. Receives the current call's entry object and the running total cost.",
    example: `meter.onTrack((entry, totalCost) => {
  console.log(entry.model, entry.inputTokens, entry.outputTokens);
  console.log('Running total:', totalCost);
});`,
    returns: "void",
  },
  {
    name: "meter.addModel()",
    signature: "addModel(id, inputPricePerM, outputPricePerM, provider)",
    desc: "Register a custom model with per-million-token pricing. After registration, use the ID in track() like any built-in model.",
    example: `meter.addModel('my-fine-tuned', 5.00, 20.00, 'MyProvider');
meter.track('my-fine-tuned', 1000, 500);`,
    returns: "void",
  },
  {
    name: "meter.export()",
    signature: "export(format?) → string",
    desc: 'Export the full session history. Supports "json" (default) and "csv". Returns a string ready to write to disk.',
    example: `const json = meter.export('json');
const csv  = meter.export('csv');
require('fs').writeFileSync('session.csv', csv);`,
    returns: "string",
  },
  {
    name: "meter.getSession()",
    signature: "getSession() → object",
    desc: "Returns the current session data as a raw JavaScript object, including per-model summaries and totals.",
    example: `const session = meter.getSession();
console.log(session.totalCost);
console.log(session.models);`,
    returns: "object",
  },
  {
    name: "meter.getHistory()",
    signature: "getHistory() → array",
    desc: "Returns the full call-by-call history array. Each entry includes model, inputTokens, outputTokens, cost, and timestamp.",
    example: `const history = meter.getHistory();
history.forEach(entry => {
  console.log(entry.model, entry.cost);
});`,
    returns: "array",
  },
  {
    name: "meter.reset()",
    signature: "reset()",
    desc: "Clears all tracked data for the current session. Useful for isolating cost measurements across different phases of your app.",
    example: `meter.track('gpt-4o', 500, 200);
meter.reset(); // clears everything
meter.totalCost(); // → 0`,
    returns: "void",
  },
  {
    name: "meter.listModels()",
    signature: "listModels() → string[]",
    desc: "Returns an array of all built-in model IDs that ai-token-cost-meter has pricing data for.",
    example: `const models = meter.listModels();
console.log(models);
// ['claude-sonnet-4-6', 'gpt-4o', 'gemini-1.5-pro', ...]`,
    returns: "string[]",
  },
];

const RETURN_COLORS: Record<string, string> = {
  void: "text-[#4a4a6a]",
  number: "text-blue-400",
  string: "text-green-400",
  object: "text-orange-400",
  "string[]": "text-purple-400",
  array: "text-cyan-400",
};

export default function ApiReference() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="api" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-green-500 mb-4">
            API Reference
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#f0f0f6] mb-4">
            Simple, predictable API
          </h2>
          <p className="text-[#8080a0] max-w-xl mx-auto">
            One global meter instance. Click any method to see the signature, description,
            and a working code example.
          </p>
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-2">
          {METHODS.map((m) => {
            const isOpen = open === m.name;
            return (
              <div
                key={m.name}
                className={`rounded-xl border transition-all ${
                  isOpen
                    ? "border-green-500/30 bg-[#0d0d14]"
                    : "border-[#1c1c28] bg-[#0d0d14] hover:border-[#2a2a3a]"
                }`}
              >
                {/* Header row */}
                <button
                  className="w-full flex items-center justify-between px-5 py-4 text-left"
                  onClick={() => setOpen(isOpen ? null : m.name)}
                >
                  <div className="flex items-center gap-4 flex-wrap">
                    <span className="font-mono font-semibold text-green-400 text-sm">
                      {m.name}
                    </span>
                    <span className="font-mono text-xs text-[#4a4a6a]">
                      {m.signature}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 ml-4">
                    <span
                      className={`hidden sm:block font-mono text-xs ${
                        RETURN_COLORS[m.returns] ?? "text-[#4a4a6a]"
                      }`}
                    >
                      → {m.returns}
                    </span>
                    <span
                      className={`text-[#4a4a6a] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      ▾
                    </span>
                  </div>
                </button>

                {/* Expanded content */}
                {isOpen && (
                  <div className="px-5 pb-5 flex flex-col gap-4 border-t border-[#1c1c28]">
                    <p className="text-sm text-[#8080a0] leading-relaxed pt-4">
                      {m.desc}
                    </p>
                    <CodeBlock code={m.example} language="javascript" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Custom Instances callout */}
        <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-purple-500/5 to-blue-500/5 border border-purple-500/20">
          <h3 className="font-semibold text-[#f0f0f6] mb-2">
            Need isolated sessions? Use{" "}
            <code className="text-purple-400 font-mono">new Tracker()</code>
          </h3>
          <p className="text-sm text-[#8080a0] mb-4 leading-relaxed">
            The default <code className="text-green-400 font-mono">meter</code> is a shared singleton.
            For per-user or per-request isolation, create independent Tracker instances.
          </p>
          <CodeBlock
            code={`const { Tracker } = require('ai-token-cost-meter');

const userA = new Tracker();
const userB = new Tracker();

userA.track('gpt-4o', 1000, 500);
userB.track('claude-sonnet-4-6', 2000, 800);

console.log(userA.totalCost()); // only userA's cost
console.log(userB.totalCost()); // only userB's cost`}
            language="javascript"
            filename="multi-session.js"
          />
        </div>
      </div>
    </section>
  );
}
