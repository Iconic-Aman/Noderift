import { useEffect } from "react";
import { Play, X } from "lucide-react";

interface LandingDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LandingDemoModal({ isOpen, onClose }: LandingDemoModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="noderift-demo-title"
        className="w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 shadow-2xl shadow-blue-950/50"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="flex items-center justify-between border-b border-slate-800 px-4 py-3 sm:px-6">
          <h2 id="noderift-demo-title" className="flex items-center gap-2 text-sm font-semibold text-white sm:text-base">
            <Play aria-hidden="true" className="h-4 w-4 text-blue-400" />
            Noderift demo
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo"
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-offset-2 cursor-pointer"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </header>
        <video
          className="block max-h-[75vh] w-full bg-black"
          src="/noderift-demo-video.mp4"
          controls
          autoPlay
          playsInline
        >
          Your browser does not support embedded videos.
        </video>
      </section>
    </div>
  );
}
