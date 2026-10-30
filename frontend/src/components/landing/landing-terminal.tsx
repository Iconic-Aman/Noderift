import { useState } from "react";
import { Terminal, Copy, Check, Shield, ChevronRight } from "lucide-react";

interface Step {
  num: number;
  title: string;
  desc: string;
  command: { linux: string | null; windows: string | null };
  next: string;
}

const COMPOSE_URL = "https://raw.githubusercontent.com/Iconic-Aman/Noderift/feature/open-source/docker-compose.yml";

const steps: Step[] = [
  {
    num: 1,
    title: "Download the Compose file",
    desc: "Save the Docker Compose file from GitHub.",
    command: {
      linux: `curl -O ${COMPOSE_URL}`,
      windows: `curl.exe -O ${COMPOSE_URL}`,
    },
    next: "The file is saved in your current folder.",
  },
  {
    num: 2,
    title: "Start the services",
    desc: "Start the services defined in the Compose file.",
    command: {
      linux: "docker compose up -d",
      windows: "docker compose up -d",
    },
    next: "Docker Compose will start the services.",
  },
  {
    num: 3,
    title: "Open Noderift",
    desc: "Open the local app in your browser.",
    command: {
      linux: "open http://localhost:3000",
      windows: "start http://localhost:3000",
    },
    next: "The local app opens at localhost:3000.",
  },
  {
    num: 4,
    title: "Set up AI",
    desc: "Add your model provider key in the editor.",
    command: { linux: null, windows: null },
    next: "Switch to AI mode in the editor to add a provider key.",
  },
];


export function LandingTerminal() {
  const [activeStep, setActiveStep] = useState(0);
  const [os, setOs] = useState<"linux" | "windows">("linux");
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="self-host-section" className="relative py-16 md:py-24 px-6 md:px-8 bg-slate-950 border-t border-slate-900 scroll-mt-12">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white mb-4 flex items-center justify-center gap-2">
            <Shield aria-hidden="true" className="h-7 w-7 text-blue-500" />
            Self-host with Docker
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Follow our 4-step terminal guide to fetch, run, and launch Noderift locally inside Docker.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
          {/* Steps selector - Left Pane */}
          <div className="lg:col-span-2 space-y-3.5">
            {steps.map((step, idx) => (
              <button
                key={step.num}
                onClick={() => setActiveStep(idx)}
                aria-pressed={activeStep === idx}
                className={`group flex w-full items-start gap-3.5 rounded-md border p-4 text-left transition-colors focus-visible:outline-offset-2 cursor-pointer ${
                  activeStep === idx
                    ? "bg-slate-900 border-slate-800 shadow-[0_4px_20px_rgba(59,130,246,0.05)]"
                    : "bg-transparent border-transparent hover:bg-slate-900/30 hover:border-slate-900"
                }`}
              >
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-all ${
                    activeStep === idx
                      ? "bg-blue-600 text-white"
                      : "bg-slate-900 text-slate-400 group-hover:text-slate-200"
                  }`}
                >
                  {step.num}
                </div>
                <div>
                  <h4 className={`text-sm font-bold transition-colors ${activeStep === idx ? "text-white" : "text-slate-300 group-hover:text-white"}`}>
                    {step.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{step.desc}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Terminal Simulator - Right Pane */}
          <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950/40 shadow-2xl relative">
            {/* Header */}
            <div className="h-10 bg-slate-900 border-b border-slate-800/80 flex items-center justify-between px-5 select-none">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              </div>
              <div className="flex items-center gap-1 rounded-md border border-slate-800 bg-slate-950/70 p-0.5 text-[10px] font-mono">
                <button
                  onClick={() => setOs("linux")}
                  aria-pressed={os === "linux"}
                  className={`px-2 py-0.5 rounded transition-all cursor-pointer ${
                    os === "linux" ? "bg-blue-600 text-white font-bold" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  macOS / Linux
                </button>
                <button
                  onClick={() => setOs("windows")}
                  aria-pressed={os === "windows"}
                  className={`px-2 py-0.5 rounded transition-all cursor-pointer ${
                    os === "windows" ? "bg-blue-600 text-white font-bold" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Windows (PowerShell)
                </button>
              </div>
              <button
                onClick={() => {
                  const command = steps[activeStep].command[os];
                  if (command) handleCopy(command);
                }}
                disabled={!steps[activeStep].command[os]}
                aria-label={copied ? "Command copied" : "Copy command"}
                className="rounded-md border border-slate-800/80 p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white disabled:opacity-40 cursor-pointer"
                title="Copy command"
              >
                {copied ? <Check size={12} className="text-emerald-500" aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
              </button>
            </div>

            <div aria-live="polite" className="flex min-h-[180px] flex-col justify-between bg-slate-950/80 p-5 font-mono text-xs leading-relaxed sm:p-6">
              <div>
                {steps[activeStep].command[os] ? (
                  <div className="break-all text-slate-300">
                    <span className="select-none text-blue-400">{os === "windows" ? "PS> " : "$ "}</span>
                    <span className="font-semibold text-white">{steps[activeStep].command[os]}</span>
                  </div>
                ) : (
                  <p className="font-sans text-sm text-slate-300">No terminal command needed for this step.</p>
                )}
                <p className="mt-5 border-t border-slate-900 pt-4 font-sans text-sm leading-6 text-slate-400">
                  <span className="font-medium text-slate-200">Next:</span> {steps[activeStep].next}
                </p>
              </div>
              <div className="text-slate-700 mt-6 flex items-center justify-between border-t border-slate-900 pt-3 select-none">
                <span>Step {steps[activeStep].num} of 4</span>
                <button type="button" className="flex min-h-8 items-center gap-0.5 rounded px-2 text-[10px] font-bold text-blue-400 transition-colors hover:bg-slate-900 hover:text-blue-300 focus-visible:outline-offset-1 cursor-pointer" onClick={() => setActiveStep((prev) => (prev + 1) % 4)}>
                  Next step <ChevronRight aria-hidden="true" size={12} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
