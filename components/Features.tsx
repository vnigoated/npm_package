import {
  Zap,
  DollarSign,
  Bell,
  Download,
  Layers,
  RadioTower,
} from "lucide-react";

const FEATURES = [
  {
    icon: Layers,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    title: "Multi-Provider",
    desc: "Track costs across Anthropic, OpenAI, Google, Meta, and Mistral from a single unified API.",
  },
  {
    icon: DollarSign,
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
    title: "Precise Pricing",
    desc: "Pre-loaded with current pricing for 25+ models. Costs calculated per million tokens, automatically.",
  },
  {
    icon: Bell,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20",
    title: "Budget Alerts",
    desc: "Set a spending cap in USD. Get instant warnings when your session crosses the threshold.",
  },
  {
    icon: RadioTower,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    title: "Live Callbacks",
    desc: "Register onTrack hooks that fire on every API call — stream costs to a dashboard, Slack, or anywhere.",
  },
  {
    icon: Download,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    title: "Export to JSON / CSV",
    desc: "Dump full session history with one call. Drop into spreadsheets, databases, or analytics pipelines.",
  },
  {
    icon: Zap,
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/20",
    title: "Zero Config",
    desc: "Works out of the box. No API keys, no setup, no config files. Two lines to start tracking.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-green-500 mb-4">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#f0f0f6] mb-4">
            Everything you need to track AI spend
          </h2>
          <p className="text-[#8080a0] max-w-xl mx-auto">
            From budget guardrails to per-call callbacks, ai-token-cost-meter gives you full
            visibility into what your AI usage actually costs.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(({ icon: Icon, color, bg, border, title, desc }) => (
            <div
              key={title}
              className="group p-6 rounded-2xl bg-[#0d0d14] border border-[#1c1c28] hover:border-[#2a2a3a] transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/30"
            >
              <div
                className={`w-10 h-10 rounded-xl ${bg} border ${border} flex items-center justify-center mb-4`}
              >
                <Icon size={18} className={color} />
              </div>
              <h3 className="font-semibold text-[#f0f0f6] mb-2">{title}</h3>
              <p className="text-sm text-[#8080a0] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
