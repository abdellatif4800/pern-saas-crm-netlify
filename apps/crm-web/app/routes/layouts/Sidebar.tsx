import { Link } from "react-router";
import { useState, useRef, useEffect } from "react";
import {
  Activity,
  Users,
  Target,
  UserCircle,
  BarChart3,
  Users2,
  Settings,
  CreditCard,
  ChevronRight,
  Plus,
  UserPlus,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";
import { useUserStore } from "~/store/useUserStore";

const employeeNav = [
  { to: "/", label: "Activity Feed", icon: Activity, exact: true },
  { to: "/contacts", label: "Contacts", icon: Users, exact: false },
  { to: "/deals", label: "Deals Pipeline", icon: Target, exact: false },
];

const adminNav = [
  { to: "/admin", label: "Analytics", icon: BarChart3, exact: true },
  { to: "/employees", label: "Employees", icon: Users2, exact: false },
  { to: "/pipeline", label: "Pipeline Settings", icon: Settings, exact: false },
  { to: "/billing", label: "Billing", icon: CreditCard, exact: false },
];

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (val: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (val: boolean) => void;
}

export function Sidebar({
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  setIsMobileOpen,
}: SidebarProps) {
  const [isActionsOpen, setIsActionsOpen] = useState(false);
  const actionsRef = useRef<HTMLDivElement>(null);
  const userRole = useUserStore((state) => state.userData?.role);
  const tenantName = useUserStore((state) => state.userData?.name) || "";

  const quickActions = [
    {
      label: "Capture Lead",
      icon: UserPlus,
      to: "/work/leads",
      color: "text-blue-500",
    },
    {
      label: "Create Deal",
      icon: Target,
      to: "/work/deals",
      color: "text-emerald-500",
    },
    {
      label: "Log Activity",
      icon: MessageSquare,
      to: "/work",
      color: "text-amber-500",
    },
  ];

  if (userRole === "ADMIN") {
    quickActions.push({
      label: "Invite Member",
      icon: Users2,
      to: "/employees",
      color: "text-indigo-500",
    });
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        actionsRef.current &&
        !actionsRef.current.contains(event.target as Node)
      ) {
        setIsActionsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const sidebarClasses = `
    fixed inset-y-0 left-0 z-50 w-72 transform bg-[var(--header-bg)] transition-all duration-300 lg:relative lg:translate-x-0 lg:z-40
    ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
    ${isCollapsed ? "lg:w-24" : "lg:w-72"}
    island-shell lg:rounded-[2.5rem] flex flex-col overflow-hidden
  `;

  return (
    <aside className={sidebarClasses}>
      <div
        className={`p-6 flex items-center justify-between ${isCollapsed ? "lg:justify-center" : ""}`}
      >
        {!isCollapsed && (
          <div className="flex items-center gap-3 rounded-2xl border border-[var(--chip-line)] bg-[var(--chip-bg)] px-4 py-2 text-sm text-[var(--sea-ink)] shadow-sm truncate">
            <div className="h-6 w-6 rounded-lg bg-[linear-gradient(135deg,#56c6be,#7ed3bf)] flex items-center justify-center text-white font-bold text-xs shrink-0">
              {tenantName.charAt(0)}
            </div>
            <span className="font-bold tracking-tight text-sm truncate">
              {tenantName}
            </span>
            <span className="font-bold tracking-tight text-sm truncate">
              {userRole}
            </span>
          </div>
        )}
        {isCollapsed && (
          <div className="h-10 w-10 rounded-lg bg-[linear-gradient(135deg,#56c6be,#7ed3bf)] flex items-center justify-center text-white font-bold text-lg hidden lg:flex shadow-sm">
            {tenantName.charAt(0)}
          </div>
        )}

        <button
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden p-2 text-[var(--sea-ink-soft)] hover:bg-white/50 rounded-xl"
        >
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 px-4 overflow-y-auto space-y-6 mt-4">
        <div>
          {!isCollapsed && (
            <p className="px-4 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--sea-ink-soft)] opacity-60">
              Workspace
            </p>
          )}
          <div className="space-y-1 mt-1">
            {employeeNav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.exact }}
                onClick={() => setIsMobileOpen(false)}
                activeProps={{
                  className:
                    "bg-[var(--lagoon)] text-[var(--sea-ink)] shadow-lg is-active",
                  style: {
                    backgroundColor: "var(--lagoon)",
                    color: "var(--sea-ink)",
                  },
                }}
                title={isCollapsed ? item.label : ""}
                className={`group flex items-center rounded-2xl px-4 py-3 text-sm font-semibold text-[var(--sea-ink-soft)] no-underline transition-all hover:bg-white/40 hover:text-[var(--sea-ink)] ${isCollapsed ? "lg:justify-center" : "justify-between"}`}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={18} className="opacity-80 shrink-0" />
                  {!isCollapsed && <span>{item.label}</span>}
                </div>
                {!isCollapsed && (
                  <ChevronRight
                    size={14}
                    className="opacity-0 group-hover:opacity-100 transition-opacity [[.is-active]_&]:hidden"
                  />
                )}
              </Link>
            ))}
          </div>
        </div>

        {userRole === "ADMIN" && (
          <div>
            {!isCollapsed && (
              <p className="px-4 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--sea-ink-soft)] opacity-60">
                Admin Panel
              </p>
            )}
            <div className="space-y-1 mt-1">
              {adminNav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: item.exact }}
                  onClick={() => setIsMobileOpen(false)}
                  activeProps={{
                    className:
                      "bg-[var(--palm)] text-[var(--bg-base)] shadow-lg is-active",
                    style: {
                      backgroundColor: "var(--palm)",
                      color: "var(--bg-base)",
                    },
                  }}
                  title={isCollapsed ? item.label : ""}
                  className={`group flex items-center rounded-2xl px-4 py-3 text-sm font-semibold text-[var(--sea-ink-soft)] no-underline transition-all hover:bg-white/40 hover:text-[var(--sea-ink)] ${isCollapsed ? "lg:justify-center" : "justify-between"}`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={18} className="opacity-80 shrink-0" />
                    {!isCollapsed && <span>{item.label}</span>}
                  </div>
                  {!isCollapsed && (
                    <ChevronRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100 transition-opacity [[.is-active]_&]:hidden"
                    />
                  )}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      <div className="p-4 mt-auto border-t border-[var(--line)] bg-white/10 space-y-4">
        <div className="relative" ref={actionsRef}>
          <button
            onClick={() => setIsActionsOpen(!isActionsOpen)}
            title="New Entry"
            className={`w-full flex items-center justify-center gap-2 rounded-2xl py-3 text-sm font-bold shadow-lg transition-all ${isActionsOpen ? "bg-[var(--sea-ink)] text-white scale-[0.98]" : "bg-[var(--lagoon)] text-[var(--sea-ink)] hover:bg-[var(--lagoon-deep)] hover:-translate-y-0.5"}`}
          >
            <Plus
              size={18}
              className={`transition-transform duration-300 ${isActionsOpen ? "rotate-45" : ""}`}
            />
            {!isCollapsed && <span>New Entry</span>}
          </button>

          {isActionsOpen && (
            <div
              className={`absolute bottom-full mb-3 island-shell rounded-[2rem] p-2 shadow-2xl z-[60] animate-in fade-in slide-in-from-bottom-2 duration-200 ${isCollapsed ? "left-0 w-48" : "left-0 w-full"}`}
            >
              {quickActions.map((action) => (
                <Link
                  key={action.label}
                  to={action.to}
                  onClick={() => {
                    setIsActionsOpen(false);
                    setIsMobileOpen(false);
                  }}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-xs font-bold text-[var(--sea-ink)] hover:bg-white/60 transition-colors"
                >
                  <action.icon size={16} className={action.color} />
                  <span>{action.label}</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`hidden lg:flex items-center gap-3 w-full px-4 py-2 text-[var(--sea-ink-soft)] hover:text-[var(--sea-ink)] transition-colors ${isCollapsed ? "justify-center" : ""}`}
        >
          {isCollapsed ? (
            <PanelLeftOpen size={20} />
          ) : (
            <>
              <PanelLeftClose size={20} />
              <span className="text-xs font-bold uppercase tracking-widest">
                Collapse
              </span>
            </>
          )}
        </button>

        <Link
          to="/profile"
          onClick={() => setIsMobileOpen(false)}
          activeProps={{
            className: "ring-2 ring-[var(--lagoon)] bg-white/60 is-active",
          }}
          className={`flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-white/40 p-2 transition hover:bg-white/60 ${isCollapsed ? "justify-center" : ""}`}
        >
          <div className="h-9 w-9 rounded-full bg-[var(--sand)] flex items-center justify-center text-[var(--palm)] shrink-0">
            <UserCircle size={24} />
          </div>
          {!isCollapsed && (
            <div className="flex-1 overflow-hidden text-left">
              <p className="text-[11px] font-bold text-[var(--sea-ink)] truncate leading-none">
                Sarah J.
              </p>
              <p className="text-[9px] text-[var(--sea-ink-soft)] truncate mt-1">
                Admin
              </p>
            </div>
          )}
        </Link>
      </div>
    </aside>
  );
}
