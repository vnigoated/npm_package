import { Package, GitBranch, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#1c1c28] py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                <Package size={14} className="text-white" />
              </div>
              <span className="font-semibold text-[#f0f0f6] text-sm">
                ai-token-cost-meter
              </span>
            </div>
            <p className="text-xs text-[#4a4a6a] max-w-xs leading-relaxed">
              Real-time AI token cost tracking for Node.js. Free and open source under the MIT license.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#4a4a6a]">
                Package
              </span>
              <a
                href="https://www.npmjs.com/package/ai-token-cost-meter"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8080a0] hover:text-[#f0f0f6] transition-colors flex items-center gap-1.5"
              >
                <ExternalLink size={12} />
                npm
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8080a0] hover:text-[#f0f0f6] transition-colors flex items-center gap-1.5"
              >
                <GitBranch size={12} />
                GitHub
              </a>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#4a4a6a]">
                Docs
              </span>
              {["Quick Start", "API Reference", "Providers", "Custom Models"].map(
                (label) => (
                  <a
                    key={label}
                    href={`#${label.toLowerCase().replace(/ /g, "")}`}
                    className="text-[#8080a0] hover:text-[#f0f0f6] transition-colors"
                  >
                    {label}
                  </a>
                )
              )}
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#4a4a6a]">
                Providers
              </span>
              {["Anthropic", "OpenAI", "Google", "Meta", "Mistral"].map((p) => (
                <span key={p} className="text-[#4a4a6a] text-sm">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-[#1c1c28] flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-[#4a4a6a]">
            © {new Date().getFullYear()} ai-token-cost-meter. Released under the MIT license.
          </span>
          <div className="flex items-center gap-1 text-xs text-[#4a4a6a]">
            <span>Built with</span>
            <span className="text-green-500">♥</span>
            <span>for the AI developer community</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
