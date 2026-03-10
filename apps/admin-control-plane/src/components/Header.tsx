import { Link } from '@tanstack/react-router'
import ThemeToggle from './ThemeToggle'
import { LogOut, Bell, Menu } from 'lucide-react'

interface HeaderProps {
  onMenuClick?: () => void
}

export default function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="island-shell rounded-[2rem] px-6 h-20 flex-shrink-0 flex items-center justify-between z-40 mx-4 mt-4 sm:mx-0 sm:mt-0">
      <div className="flex items-center gap-4 lg:hidden">
        <button 
          onClick={onMenuClick}
          className="p-2 text-[var(--sea-ink-soft)] hover:bg-white/50 rounded-xl transition-colors"
        >
          <Menu size={24} />
        </button>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] px-3 py-1.5 text-xs text-[var(--sea-ink)] no-underline"
        >
          <span className="h-2 w-2 rounded-full bg-[linear-gradient(90deg,#56c6be,#7ed3bf)]" />
          Control Plane
        </Link>
      </div>

      <div className="hidden lg:block">
        <p className="text-[10px] font-bold text-[var(--sea-ink-soft)] uppercase tracking-[0.2em] opacity-60">System Operational</p>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <button className="rounded-xl p-2 text-[var(--sea-ink-soft)] transition hover:bg-white/50 hover:text-[var(--sea-ink)] relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-rose-500 border-2 border-[var(--surface)]" />
        </button>
        
        <ThemeToggle />

        <div className="h-6 w-px bg-[var(--line)] mx-1 hidden sm:block" />

        <Link
          to="/login"
          className="flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/50 px-5 py-2.5 text-xs font-bold text-[var(--sea-ink-soft)] transition hover:bg-[var(--link-bg-hover)] hover:text-rose-600 shadow-sm"
          title="Sign Out"
        >
          <span className="hidden sm:inline">Sign Out</span>
          <LogOut size={16} />
        </Link>
      </div>
    </header>
  )
}
