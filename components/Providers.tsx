const PROVIDERS = [
  {
    name: "Anthropic",
    color: "#f97316",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20",
    models: ["claude-opus-4-7", "claude-sonnet-4-6", "claude-haiku-4-5", "Claude 3.x series"],
    count: "4+",
    logo: "A",
  },
  {
    name: "OpenAI",
    color: "#3b82f6",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    models: ["gpt-4o", "gpt-4o-mini", "gpt-4-turbo", "o1", "o1-mini", "o3-mini"],
    count: "8",
    logo: "O",
  },
  {
    name: "Google",
    color: "#22c55e",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
    models: ["gemini-1.5-pro", "gemini-1.5-flash", "gemini-2.0-flash", "gemini-2.0-flash-lite"],
    count: "4",
    logo: "G",
  },
  {
    name: "Meta",
    color: "#a855f7",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    models: ["llama-3.3-70b", "llama-3.1-8b"],
    count: "2",
    logo: "M",
  },
  {
    name: "Mistral",
    color: "#06b6d4",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    models: ["mistral-large", "mistral-small", "mixtral-8x7b"],
    count: "3",
    logo: "Mi",
  },
];

export default function Providers() {
  return (
    <section id="providers" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-green-500 mb-4">
            Supported Providers
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#f0f0f6] mb-4">
            One package, every major provider
          </h2>
          <p className="text-[#8080a0] max-w-xl mx-auto">
            Built-in pricing for 25+ models across 5 providers. Add any custom model
            with your own per-million token rates.
          </p>
        </div>

        {/* Provider cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROVIDERS.map((p) => (
            <div
              key={p.name}
              className={`p-5 rounded-2xl bg-[#0d0d14] border ${p.border} hover:shadow-xl hover:shadow-black/20 transition-all group`}
            >
              {/* Provider header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl ${p.bg} border ${p.border} flex items-center justify-center font-bold text-sm`}
                    style={{ color: p.color }}
                  >
                    {p.logo}
                  </div>
                  <span className="font-semibold text-[#f0f0f6]">{p.name}</span>
                </div>
                <span
                  className={`text-xs font-medium px-2 py-0.5 rounded-full ${p.bg} border ${p.border}`}
                  style={{ color: p.color }}
                >
                  {p.count} models
                </span>
              </div>

              {/* Model list */}
              <div className="flex flex-col gap-1.5">
                {p.models.map((model) => (
                  <div key={model} className="flex items-center gap-2">
                    <div
                      className="w-1 h-1 rounded-full shrink-0"
                      style={{ background: p.color + "80" }}
                    />
                    <span className="text-xs font-mono text-[#8080a0]">{model}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Custom model card */}
          <div className="p-5 rounded-2xl bg-[#0d0d14] border border-dashed border-[#2a2a3a] hover:border-green-500/30 transition-all group">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 font-bold text-lg">
                +
              </div>
              <span className="font-semibold text-[#f0f0f6]">Custom Model</span>
            </div>
            <p className="text-xs text-[#8080a0] mb-3 leading-relaxed">
              Register any model with your own pricing in one line.
            </p>
            <code className="block text-xs font-mono text-green-400 bg-green-500/5 border border-green-500/10 rounded-lg px-3 py-2 leading-relaxed">
              meter.addModel(<br />
              &nbsp;&nbsp;&apos;my-model&apos;,<br />
              &nbsp;&nbsp;5.00, 20.00,<br />
              &nbsp;&nbsp;&apos;MyProvider&apos;<br />
              );
            </code>
          </div>
        </div>
      </div>
    </section>
  );
}
