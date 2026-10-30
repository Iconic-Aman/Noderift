import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ExternalLink, Github, KeyRound, LayoutDashboard } from "lucide-react";
import { UserMenu } from "@/components/user-menu";

interface AppNavbarProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  backTo?: string;
  children?: React.ReactNode;
}

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, to: "/dashboard" },
  { label: "Credentials", icon: KeyRound, to: "/credentials" },
];

export function AppNavbar({ title, subtitle, showBack, backTo, children }: AppNavbarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    if (backTo) {
      navigate(backTo);
    } else if (location.state?.from) {
      navigate(location.state.from);
    } else {
      navigate(-1);
    }
  };

  const activeIndex = navItems.findIndex((item) => location.pathname === item.to);

  return (
    <header className="sticky top-0 z-50 -mb-[72px] h-[72px] border-b border-line bg-slate-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          {showBack && (
            <button
              onClick={handleBack}
              aria-label="Go back"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-offset-2 cursor-pointer"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            </button>
          )}

          <Link to="/" aria-label="Noderift home" className="flex shrink-0 items-center gap-2 text-white transition-colors hover:text-slate-200">
            <img src="/noderift-icon.jpg" alt="" className="h-9 w-9 rounded-lg object-cover" />
            <span className="hidden text-sm font-bold tracking-wide sm:inline">Noderift</span>
          </Link>

          {title && (
            <>
              <div aria-hidden="true" className="hidden h-6 w-px bg-slate-700 sm:block" />
              <div className="hidden min-w-0 flex-col sm:flex">
                <span className="truncate text-xs font-semibold text-slate-100">{title}</span>
                {subtitle && <span className="truncate text-[11px] text-slate-400">{subtitle}</span>}
              </div>
            </>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {children && <div className="app-navbar-extra flex items-center">{children}</div>}

          <nav aria-label="Main navigation" className="relative flex h-[52px] items-center gap-1 md:h-16">
            {activeIndex >= 0 && (
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute left-0 top-0 z-0 h-[52px] w-[52px] rounded-[10px] border border-blue-400/40 bg-blue-500/[0.14] transition-transform duration-200 ease-out md:h-16 md:w-16 ${
                  activeIndex === 1 ? "translate-x-14 md:translate-x-[68px]" : "translate-x-0"
                }`}
              >
                <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-blue-300 shadow-[0_0_8px_rgba(96,165,250,0.9)]" />
              </span>
            )}
            {navItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = index === activeIndex;

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  state={item.to === "/credentials" ? { from: location.pathname } : undefined}
                  aria-current={isActive ? "page" : undefined}
                  className={`navbar-tile-enter group relative z-10 flex h-[52px] w-[52px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-[10px] border border-transparent text-center transition-[transform,color,background-color] duration-150 ease-out hover:-translate-y-0.5 active:scale-[0.96] md:h-16 md:w-16 ${
                    isActive
                      ? "text-blue-300 hover:bg-blue-500/10"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                  style={{ animationDelay: `${index * 40}ms` }}
                >
                  <Icon
                    aria-hidden="true"
                    className={`h-5 w-5 transition-transform duration-150 group-hover:scale-[1.08] ${isActive ? "text-blue-300" : ""}`}
                  />
                  <span className="hidden max-w-full truncate text-xs leading-4 md:block">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <a
            href="https://github.com/Iconic-Aman/Noderift"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (opens in a new tab)"
            title="GitHub"
            className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-slate-300 transition-colors hover:bg-slate-800 hover:text-white active:scale-[0.96] focus-visible:outline-offset-2 cursor-pointer"
          >
            <Github aria-hidden="true" className="h-5 w-5" />
            <ExternalLink aria-hidden="true" className="absolute right-1 top-1 h-2.5 w-2.5 text-slate-400" />
          </a>

          <div aria-hidden="true" className="mx-1 h-6 w-px shrink-0 bg-slate-700/70" />
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
