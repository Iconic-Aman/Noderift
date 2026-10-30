import { useState } from "react";
import { Cloud, Sparkles, ArrowRight, Check, HardDrive, Terminal, Copy } from "lucide-react";
import { CloudTrialModal } from "./cloud-trial-modal";
import toast from "react-hot-toast";

const DEPLOYMENT_OPTIONS = [
  {
    id: "localhost" as const,
    tag: "Self-hosted",
    title: "Run locally",
    description: "Run Noderift with Docker and keep workflow data and credentials in your environment.",
    badge: { text: "Open source", cls: "bg-slate-800/80 border-slate-700 text-slate-300" },
    icon: HardDrive,
    highlights: ["Run with Docker", "Keep control of your runtime", "Inspect and modify the source"],
    extraHighlight: "Manage the runtime and updates yourself",
    codeSnippet: "curl -O https://raw.githubusercontent.com/Iconic-Aman/Noderift/feature/open-source/docker-compose.yml && docker compose up -d",
    ctaText: "Self-host with Docker",
    ctaIcon: Terminal,
  },
  {
    id: "cloud" as const,
    tag: "Hosted",
    title: "Noderift Cloud",
    description: "Open Noderift in your browser without setting up a local environment.",
    badge: { text: "Cloud hosted", cls: "bg-indigo-500/20 border-indigo-500/30 text-indigo-300" },
    icon: Cloud,
    highlights: ["No local installation", "Cloud webhooks and execution logs", "Free trial available"],
    extraHighlight: "1,000 cloud node executions per month",
    ctaText: "Start free trial",
    ctaIcon: ArrowRight,
    isCloudCta: true,
  },
];

export function LandingModes() {
  const [activeId, setActiveId] = useState<"localhost" | "cloud">("localhost");
  const [showCloudModal, setShowCloudModal] = useState(false);

  const copyCode = (e: React.MouseEvent, code: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(code);
    toast.success("Docker command copied!");
  };

  return (
    <section className="relative overflow-hidden bg-slate-950 px-4 py-16 sm:px-6 md:px-8 md:py-20">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-slate-400">
            Deployment options
          </span>
          <h2 className="mb-3 text-3xl font-bold text-white sm:text-4xl">Choose where to run Noderift</h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Run it on your own machine or use the hosted app.
          </p>
        </div>

        <div className="flex w-full flex-col items-stretch gap-4 transition-all duration-150 md:flex-row md:gap-5">
          {DEPLOYMENT_OPTIONS.map((opt) => {
            const isSelected = activeId === opt.id;
            const Icon = opt.icon;
            const CtaIcon = opt.ctaIcon;

            return (
              <div
                key={opt.id}
                onMouseEnter={() => setActiveId(opt.id)}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-lg border p-5 transition-colors duration-150 ease-out sm:p-7 ${
                  isSelected
                    ? opt.id === "localhost"
                      ? "md:flex-[1.15] border-blue-500/50 bg-slate-900/70"
                      : "md:flex-[1.15] border-indigo-500/50 bg-slate-900/70"
                    : "md:flex-[0.95] border-slate-800 bg-slate-900/30 hover:border-slate-700"
                }`}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-md border ${
                      opt.id === "localhost" ? "bg-blue-500/10 border-blue-500/20 text-blue-400" : "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"
                    }`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ${opt.badge.cls}`}>
                      {opt.badge.text}
                    </span>
                  </div>

                  <div className="mb-2">
                    <p className={`mb-1 text-[10px] font-bold uppercase tracking-widest ${opt.id === "localhost" ? "text-blue-400" : "text-indigo-400"}`}>
                      {opt.tag}
                    </p>
                    <h3 className="text-xl font-bold text-white">{opt.title}</h3>
                  </div>

                  <p className="mb-5 text-sm leading-6 text-slate-400">{opt.description}</p>

                  <div className={`mb-5 rounded-md border p-4 ${
                    opt.id === "localhost" ? "bg-slate-950/60 border-slate-800" : "bg-indigo-950/20 border-indigo-500/30"
                  }`}>
                    {opt.id === "cloud" && (
                      <div className="flex items-center justify-between mb-2">
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-indigo-300">
                          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />                           Free trial
                        </span>
                        <span className="rounded-sm border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                          $0 / month
                        </span>
                      </div>
                    )}
                    {opt.id === "localhost" && <div className="mb-2 text-xs font-semibold text-slate-300">Included</div>}
                    <ul className="space-y-2">
                      {opt.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs text-slate-300">
                          <Check className={`h-3.5 w-3.5 flex-shrink-0 ${opt.id === "localhost" ? "text-blue-400" : "text-indigo-400"}`} />
                          <span>{item}</span>
                        </li>
                      ))}
                      {isSelected && opt.extraHighlight && (
                        <li className="flex items-center gap-2 text-xs text-slate-300">
                          <Check className={`h-3.5 w-3.5 flex-shrink-0 ${opt.id === "localhost" ? "text-blue-400" : "text-indigo-400"}`} />
                          <span>{opt.extraHighlight}</span>
                        </li>
                      )}
                    </ul>
                  </div>

                  {isSelected && opt.codeSnippet && (
                    <div className="mb-5 flex items-center justify-between gap-2 rounded-md border border-slate-800 bg-slate-950 p-3">
                      <code className="text-[11px] font-mono text-blue-300 truncate">{opt.codeSnippet}</code>
                      <button onClick={(e) => copyCode(e, opt.codeSnippet!)} aria-label="Copy Docker command" className="shrink-0 rounded p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-offset-2 cursor-pointer" title="Copy command">
                        <Copy size={13} />
                      </button>
                    </div>
                  )}
                </div>

                {opt.isCloudCta ? (
                  <button
                    onClick={() => setShowCloudModal(true)}
                    className="flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 focus-visible:outline-offset-2 cursor-pointer"
                  >
                    {opt.ctaText} <CtaIcon size={16} />
                  </button>
                ) : (
                  <a
                    href="#self-host-section"
                    className="flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-blue-500/30 bg-blue-500/10 px-6 py-3.5 text-center text-sm font-semibold text-blue-300 transition-colors hover:border-blue-500 hover:bg-blue-600 hover:text-white focus-visible:outline-offset-2 cursor-pointer"
                  >
                    <CtaIcon size={16} /> {opt.ctaText}
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      <CloudTrialModal isOpen={showCloudModal} onClose={() => setShowCloudModal(false)} />
    </section>
  );
}
