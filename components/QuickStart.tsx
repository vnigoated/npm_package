import CodeBlock from "./CodeBlock";

const STEPS = [
  {
    step: "01",
    title: "Install the package",
    desc: "Add ai-token-cost-meter to your project with npm, yarn, or pnpm.",
    code: `npm install ai-token-cost-meter`,
    language: "bash",
  },
  {
    step: "02",
    title: "Track your API calls",
    desc: "Call meter.track() after each AI API call, or use trackFromResponse() to read counts directly from the response object.",
    code: `const { meter } = require('ai-token-cost-meter');

// Option A: Manual tracking
meter.track('claude-sonnet-4-6', 1500, 800);

// Option B: Auto-parse from SDK response
const response = await anthropic.messages.create({ ... });
meter.trackFromResponse('claude-sonnet-4-6', response);`,
    language: "javascript",
  },
  {
    step: "03",
    title: "Report and export",
    desc: "Print a formatted table to the console, export to JSON or CSV, or access raw session data.",
    code: `// Print the cost table
meter.report();

// Export to CSV
const csv = meter.export('csv');
require('fs').writeFileSync('ai-costs.csv', csv);

// Get total cost
console.log(\`Session cost: \$\${meter.totalCost().toFixed(4)}\`);`,
    language: "javascript",
  },
];

export default function QuickStart() {
  return (
    <section id="quickstart" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-green-500 mb-4">
            Quick Start
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#f0f0f6] mb-4">
            Up and running in 60 seconds
          </h2>
          <p className="text-[#8080a0] max-w-xl mx-auto">
            No configuration files, no API keys, no boilerplate. Install, import, track.
          </p>
        </div>

        {/* Steps */}
        <div className="flex flex-col gap-8">
          {STEPS.map(({ step, title, desc, code, language }, i) => (
            <div key={step} className="grid lg:grid-cols-[280px_1fr] gap-6 items-start">
              {/* Step label */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                    <span className="text-xs font-bold text-green-400">{step}</span>
                  </div>
                  {/* Connector line */}
                  {i < STEPS.length - 1 && (
                    <div className="hidden lg:block w-px h-px" />
                  )}
                </div>
                <h3 className="text-lg font-semibold text-[#f0f0f6]">{title}</h3>
                <p className="text-sm text-[#8080a0] leading-relaxed">{desc}</p>
              </div>

              {/* Code block */}
              <CodeBlock code={code} language={language} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
