import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/_authenticated/settings/')({
  component: Settings,
})

function Settings() {
  const [activeTab, setActiveTab] = useState('Global')

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header>
        <p className="island-kicker mb-2">Platform Configuration</p>
        <h1 className="display-title text-4xl font-bold tracking-tight text-[var(--sea-ink)]">
          System Settings
        </h1>
      </header>

      <div className="grid gap-8 lg:grid-cols-4">
        {/* Navigation Tabs */}
        <aside className="space-y-2">
          {['Global', 'Billing', 'Authentication', 'Notifications'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full text-left px-6 py-3 rounded-2xl text-sm font-bold transition-all ${
                activeTab === tab 
                  ? 'bg-[var(--lagoon)] text-[var(--sea-ink)] shadow-md' 
                  : 'text-[var(--sea-ink-soft)] hover:bg-white/40'
              }`}
            >
              {tab} Settings
            </button>
          ))}
        </aside>

        {/* Content Area */}
        <div className="lg:col-span-3">
          <section className="island-shell rounded-[2rem] p-8 sm:p-12 space-y-8">
            <h3 className="text-xl font-bold text-[var(--sea-ink)]">{activeTab} Configuration</h3>
            
            <div className="space-y-6">
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-[var(--sea-ink)]">Platform Environment Name</label>
                <input
                  type="text"
                  className="w-full rounded-xl border border-[var(--line)] bg-white/50 px-4 py-3 text-sm focus:border-[var(--lagoon-deep)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)]"
                  defaultValue="Production Control Plane v4"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-bold text-[var(--sea-ink)]">Global Support Email</label>
                <input
                  type="email"
                  className="w-full rounded-xl border border-[var(--line)] bg-white/50 px-4 py-3 text-sm focus:border-[var(--lagoon-deep)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)]"
                  defaultValue="support@platform-hq.io"
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-[var(--sea-ink)]">Default Tenant Quota</label>
                  <input
                    type="number"
                    className="w-full rounded-xl border border-[var(--line)] bg-white/50 px-4 py-3 text-sm focus:border-[var(--lagoon-deep)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)]"
                    defaultValue="100"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-[var(--sea-ink)]">Platform Fee (%)</label>
                  <input
                    type="number"
                    className="w-full rounded-xl border border-[var(--line)] bg-white/50 px-4 py-3 text-sm focus:border-[var(--lagoon-deep)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)]"
                    defaultValue="2.5"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-[var(--line)] flex justify-end">
                <button className="rounded-full bg-[var(--lagoon)] px-8 py-3 text-sm font-bold text-[var(--sea-ink)] shadow-lg transition hover:bg-[var(--lagoon-deep)] hover:-translate-y-0.5">
                  Save Changes
                </button>
              </div>
            </div>
          </section>

          {/* Danger Zone */}
          <section className="mt-8 island-shell rounded-[2rem] p-8 sm:p-12 border-rose-100 bg-[linear-gradient(135deg,rgba(225,29,72,0.05),transparent)]">
            <h3 className="text-xl font-bold text-rose-700 mb-4">Danger Zone</h3>
            <p className="text-sm text-rose-600 mb-6 leading-relaxed">
              Actions in this section are destructive and cannot be undone. Changing global RBAC or clearing system logs will affect all tenant operations.
            </p>
            <button className="rounded-full border border-rose-200 bg-white/40 px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-rose-700 transition hover:bg-rose-50">
              Clear All System Logs
            </button>
          </section>
        </div>
      </div>
    </div>
  )
}
