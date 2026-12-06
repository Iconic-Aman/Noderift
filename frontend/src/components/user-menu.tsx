import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { User, LayoutDashboard, KeyRound, LogOut, ChevronDown, Home } from "lucide-react";
import { useUser } from "@/hooks/useUser";

export function UserMenu() {
  const [open, setOpen] = useState(false);
  const { user, firstName, logout } = useUser();
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (event: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const goTo = (path: string) => {
    setOpen(false);
    navigate(path, { state: { from: location.pathname } });
  };

  const isHome = location.pathname === "/";
  const isDashboard = location.pathname === "/dashboard";
  const isCredentials = location.pathname === "/credentials";

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`Account menu for ${firstName}`}
        aria-expanded={open}
        aria-haspopup="true"
        className={`flex h-[52px] w-[52px] items-center justify-center gap-2 rounded-[10px] border text-xs font-semibold transition-[background-color,border-color,color] duration-150 focus-visible:outline-offset-2 md:h-16 md:w-auto md:min-w-24 md:justify-start md:px-2.5 cursor-pointer ${
          open
            ? "border-slate-700 bg-slate-800 text-white"
            : "border-transparent bg-transparent text-slate-100 hover:border-slate-700 hover:bg-slate-800 hover:text-white"
        }`}
      >
        <div className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-blue-500/30 bg-blue-600/20 text-blue-300">
          {user?.picture ? (
            <img src={user.picture} alt={firstName} className="h-full w-full object-cover" />
          ) : (
            <User aria-hidden="true" size={14} />
          )}
        </div>
        <span className="hidden max-w-[120px] truncate text-slate-100 md:inline">{firstName}</span>
        <ChevronDown aria-hidden="true" size={14} className={`hidden text-slate-300 transition-transform duration-150 md:block ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="user-menu-dropdown absolute right-0 z-50 mt-2 w-52 rounded-[10px] border border-slate-700 bg-slate-900 p-1.5 shadow-lg">
          <div className="mb-1 border-b border-slate-700/80 px-3 py-2">
            <p className="text-xs font-semibold text-white truncate">{user?.name || firstName}</p>
            <p className="text-[11px] text-slate-400 truncate">{user?.email}</p>
          </div>

          {!isHome && (
            <button
              onClick={() => goTo("/")}
              className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-offset-1 cursor-pointer"
            >
              <Home size={14} className="text-blue-400" />
              Home
            </button>
          )}

          {!isDashboard && (
            <button
              onClick={() => goTo("/dashboard")}
              className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-offset-1 cursor-pointer"
            >
              <LayoutDashboard size={14} className="text-indigo-400" />
              Dashboard
            </button>
          )}

          {!isCredentials && (
            <button
              onClick={() => goTo("/credentials")}
              className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-offset-1 cursor-pointer"
            >
              <KeyRound size={14} className="text-amber-400" />
              Credentials
            </button>
          )}

          <div className="my-1 h-px bg-slate-700/70" />

          <button
            onClick={() => {
              setOpen(false);
              logout();
            }}
            className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-xs font-medium text-rose-300 transition-colors hover:bg-rose-500/10 hover:text-rose-200 focus-visible:outline-offset-1 cursor-pointer"
          >
            <LogOut size={14} />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
