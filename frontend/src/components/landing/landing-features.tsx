import { Zap, Cpu, Plug } from "lucide-react";

const features = [
  {
    title: "Describe the workflow",
    description: "Write what you want to automate. Review the generated nodes and connections in the editor.",
    icon: Zap,
  },
  {
    title: "Edit before running",
    description: "Adjust nodes and settings in the visual editor, then run the workflow and follow its execution.",
    icon: Cpu,
  },
  {
    title: "Connect your tools",
    description: "Build with triggers, API requests, integrations, code, and schedules in one workflow.",
    icon: Plug,
  },
];

export function LandingFeatures() {
  return (
    <section className="relative py-16 md:py-24 px-6 md:px-8 bg-slate-950">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-lg border border-line bg-surface p-6 transition-colors duration-150 hover:border-slate-600 sm:p-7"
              >
                <div className="flex flex-col items-start text-left">
                  <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-md bg-blue-500/10 text-blue-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 text-base font-semibold text-white">{feature.title}</h3>
                  <p className="text-sm leading-6 text-slate-400">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
