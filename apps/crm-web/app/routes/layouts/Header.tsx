import { Link, useNavigate } from "react-router";
import { ThemeToggle } from "./ThemeToggle";
import { Bell, Search, Menu } from "lucide-react";

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const navigate = useNavigate();

  async function handleSignOut() {
    await fetch(`${import.meta.env.VITE_API_URL}/auth/sign-out`, {
      method: "POST",
      credentials: "include",
    });
    navigate("/signin");
  }

  return (
    <>
      <header className="island-shell relative rounded-[2rem] px-6 h-20 flex-shrink-0 flex items-center justify-between z-30 mx-4 mt-4 sm:mx-0 sm:mt-0">
        <nav className="flex w-full items-center justify-between">
          <div className="flex items-center gap-4 lg:hidden">
            <button
              onClick={onMenuClick}
              className="p-2 text-[var(--sea-ink-soft)] hover:bg-[var(--foam)] rounded-xl transition-colors"
            >
              <Menu size={24} />
            </button>
            <span className="font-bold text-[var(--sea-ink)] text-sm">
              Acme CRM
            </span>
          </div>

          <div className="hidden lg:flex flex-1 max-w-md">
            <div className="relative w-full group">
              <Search
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--sea-ink-soft)] group-focus-within:text-[var(--lagoon-deep)] transition-colors"
              />
              <input
                type="text"
                placeholder="Search leads, deals, or team members..."
                className="w-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-10 py-2.5 text-xs text-[var(--sea-ink)] placeholder:text-[var(--sea-ink-soft)] focus:bg-[var(--surface-strong)] focus:border-[var(--lagoon-deep)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)] transition-all shadow-sm"
              />
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2 sm:gap-4">
            <button className="rounded-xl p-2 text-[var(--sea-ink-soft)] transition hover:bg-[var(--foam)] hover:text-[var(--sea-ink)] relative group">
              <Bell size={20} />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[var(--lagoon)] border-2 border-[var(--surface)] group-hover:scale-110 transition-transform" />
            </button>

            <ThemeToggle />

            <div className="h-6 w-px bg-[var(--line)] mx-1 hidden sm:block" />

            <button
              onClick={handleSignOut}
              className="flex items-center justify-center h-10 w-10 rounded-full border border-[var(--line)] bg-[var(--surface)] text-rose-500 transition hover:bg-rose-50 hover:border-rose-200 shadow-sm"
              title="Sign Out"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
