import { Link } from '@tanstack/react-router'
import { 
  LayoutDashboard, 
  Users, 
  Server, 
  Settings,
  ShieldCheck,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  X
} from 'lucide-react'

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { to: '/tenants', label: 'Tenants', icon: Users, exact: false },
  { to: '/infrastructure', label: 'Infrastructure', icon: Server, exact: false },
  { to: '/settings', label: 'Settings', icon: Settings, exact: false },
]

interface SidebarProps {
  isCollapsed: boolean
  setIsCollapsed: (val: boolean) => void
  isMobileOpen: boolean
  setIsMobileOpen: (val: boolean) => void
}

export default function Sidebar({ isCollapsed, setIsCollapsed, isMobileOpen, setIsMobileOpen }: SidebarProps) {
  const sidebarClasses = `
    fixed inset-y-0 left-0 z-[70] w-72 transform bg-[var(--header-bg)] transition-transform duration-300 lg:relative lg:translate-x-0
    ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
    ${isCollapsed ? 'lg:w-24' : 'lg:w-72'}
    island-shell lg:rounded-[2.5rem] flex flex-col overflow-hidden
  `

  return (
    <aside className={sidebarClasses}>
      {/* Header / Logo */}
      <div className={`p-6 flex items-center justify-between ${isCollapsed ? 'lg:justify-center' : ''}`}>
        {!isCollapsed && (
          <Link
            to="/"
            className="flex items-center gap-3 rounded-2xl border border-[var(--chip-line)] bg-[var(--chip-bg)] px-4 py-2 text-sm text-[var(--sea-ink)] no-underline shadow-sm"
          >
            <span className="h-3 w-3 rounded-full bg-[linear-gradient(90deg,#56c6be,#7ed3bf)]" />
            <span className="font-bold tracking-tight text-base">Control Plane</span>
          </Link>
        )}
        {isCollapsed && (
          <div className="h-10 w-10 rounded-full bg-[linear-gradient(90deg,#56c6be,#7ed3bf)] shadow-sm hidden lg:flex items-center justify-center text-white">
            <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
          </div>
        )}
        
        {/* Mobile Close Button */}
        <button 
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden p-2 text-[var(--sea-ink-soft)] hover:bg-white/50 rounded-xl"
        >
          <X size={20} />
        </button>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto mt-4">
        {!isCollapsed && (
          <p className="px-4 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--sea-ink-soft)] opacity-60">
            Main Navigation
          </p>
        )}
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            activeOptions={{ exact: item.exact }}
            onClick={() => setIsMobileOpen(false)}
            activeProps={{ 
              className: 'bg-[var(--lagoon)] text-[var(--sea-ink)] shadow-lg is-active',
              style: { backgroundColor: 'var(--lagoon)', color: 'var(--sea-ink)' }
            }}
            title={isCollapsed ? item.label : ''}
            className={`group flex items-center rounded-2xl px-4 py-3.5 text-sm font-semibold text-[var(--sea-ink-soft)] no-underline transition-all hover:bg-white/40 hover:text-[var(--sea-ink)] ${isCollapsed ? 'lg:justify-center' : 'justify-between'}`}
          >
            <div className="flex items-center gap-3">
              <item.icon size={20} className="opacity-80 shrink-0" />
              {!isCollapsed && <span>{item.label}</span>}
            </div>
            {!isCollapsed && (
              <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity [[.is-active]_&]:hidden" />
            )}
          </Link>
        ))}
      </nav>

      {/* Footer / Toggle */}
      <div className="p-4 mt-auto border-t border-[var(--line)] bg-white/10 space-y-4">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`hidden lg:flex items-center gap-3 w-full px-4 py-2 text-[var(--sea-ink-soft)] hover:text-[var(--sea-ink)] transition-colors ${isCollapsed ? 'justify-center' : ''}`}
        >
          {isCollapsed ? <PanelLeftOpen size={20} /> : (
            <>
              <PanelLeftClose size={20} />
              <span className="text-xs font-bold uppercase tracking-widest">Collapse</span>
            </>
          )}
        </button>

        <div className={`mt-2 flex items-center gap-3 ${isCollapsed ? 'lg:justify-center' : ''}`}>
          <div className="h-9 w-9 rounded-full bg-[var(--lagoon)] flex items-center justify-center text-white text-xs font-bold shadow-inner shrink-0">
            SA
          </div>
          {!isCollapsed && (
            <div className="flex-1 overflow-hidden">
              <p className="text-[11px] font-bold text-[var(--sea-ink)] truncate leading-none">Super Admin</p>
              <p className="text-[9px] text-[var(--sea-ink-soft)] truncate mt-1">admin@platform.com</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}
