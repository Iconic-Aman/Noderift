import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, ArrowRight, Terminal } from "lucide-react";

export function LandingHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const navigate = useNavigate();
  const [hasToken, setHasToken] = useState(false);

  useEffect(() => {
    setHasToken(!!localStorage.getItem("noderift_token"));

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;
      canvas.width = width;
      canvas.height = height;

      ctx.clearRect(0, 0, width, height);

      // Draw grid
      const dotSize = 1;
      const spacing = 30;
      const opacity = 0.05;

      for (let x = 0; x < width; x += spacing) {
        for (let y = 0; y < height; y += spacing) {
          ctx.fillStyle = `rgba(148, 163, 184, ${opacity})`;
          ctx.fillRect(x, y, dotSize, dotSize);
        }
      }

    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  const handleCTA = () => {
    if (hasToken) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  };

  return (
    <section className="relative min-h-[85vh] pt-32 pb-16 flex items-center justify-center overflow-hidden bg-slate-950">
      {/* Background canvas for grid and glow */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-6">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Open source and cloud</span>
        </div>

        {/* Headline */}
        <h1 className="text-balance text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-[1.15] text-white">
          <span className="inline-block">Build workflows</span>
          <br />
          <span className="inline-block bg-gradient-to-r from-blue-500 to-indigo-400 bg-clip-text text-transparent">
            from a prompt.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-base sm:text-lg md:text-xl text-slate-400 mb-10 max-w-xl mx-auto leading-relaxed">
          Describe what you want to automate, review the generated workflow, then run it
          with execution updates in the editor.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={handleCTA}
            className="w-full sm:w-auto min-h-11 rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500 active:bg-blue-700 focus-visible:outline-offset-2 whitespace-nowrap cursor-pointer flex items-center justify-center gap-2"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
            {hasToken ? "Open dashboard" : "Get started"}
          </button>
          <a
            href="#self-host-section"
            className="min-h-11 rounded-md px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-offset-2 whitespace-nowrap flex items-center justify-center gap-2 cursor-pointer"
          >
            <Terminal className="w-4 h-4 text-blue-400" />
            Self-Host with Docker ↓
          </a>
        </div>
      </div>
    </section>
  );
}
