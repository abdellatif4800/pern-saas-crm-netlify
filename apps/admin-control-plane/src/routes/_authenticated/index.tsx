import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/')({
  component: Dashboard,
})

function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header>
        <p className="island-kicker mb-2">Platform Overview</p>
        <h1 className="display-title text-4xl font-bold tracking-tight text-[var(--sea-ink)] sm:text-5xl">
          Global Dashboard
        </h1>
      </header>

      {/* Stats Grid */}
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { label: 'Monthly Recurring Revenue', value: '$128,430', change: '+12.5%', trend: 'up' },
          { label: 'Active Tenants', value: '1,248', change: '+4.2%', trend: 'up' },
          { label: 'System Health', value: '99.98%', change: 'Stable', trend: 'neutral' },
        ].map((stat) => (
          <article key={stat.label} className="island-shell rounded-3xl p-6">
            <p className="text-sm font-semibold text-[var(--sea-ink-soft)]">{stat.label}</p>
            <div className="mt-4 flex items-baseline justify-between">
              <h2 className="text-3xl font-bold text-[var(--sea-ink)]">{stat.value}</h2>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                stat.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
              }`}>
                {stat.change}
              </span>
            </div>
          </article>
        ))}
      </section>

      {/* Main Content Area */}
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Recent Tenants */}
        <section className="island-shell rounded-3xl p-8">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-lg font-bold text-[var(--sea-ink)]">Recent Tenants</h3>
            <button className="text-xs font-semibold text-[var(--lagoon-deep)] hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {[
              { name: 'Acme Corp', industry: 'Manufacturing', status: 'Active' },
              { name: 'Globex', industry: 'Infrastructure', status: 'Active' },
              { name: 'Soylent Corp', industry: 'Food & Beverage', status: 'Pending' },
            ].map((tenant) => (
              <div key={tenant.name} className="flex items-center justify-between border-b border-[var(--line)] pb-4 last:border-0 last:pb-0">
                <div>
                  <p className="font-bold text-[var(--sea-ink)]">{tenant.name}</p>
                  <p className="text-xs text-[var(--sea-ink-soft)]">{tenant.industry}</p>
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                  tenant.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {tenant.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* System Alerts */}
        <section className="island-shell rounded-3xl p-8">
          <h3 className="mb-6 text-lg font-bold text-[var(--sea-ink)]">System Alerts</h3>
          <div className="space-y-4">
            <div className="rounded-2xl bg-amber-50 border border-amber-100 p-4">
              <div className="flex gap-3">
                <div className="h-2 w-2 mt-1.5 rounded-full bg-amber-500 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-amber-900 leading-none">Database Connection Peak</p>
                  <p className="text-xs text-amber-800 mt-1">Pool 12-B reaching 85% capacity in US-East-1 region.</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl bg-blue-50 border border-blue-100 p-4">
              <div className="flex gap-3">
                <div className="h-2 w-2 mt-1.5 rounded-full bg-blue-500 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-blue-900 leading-none">Maintenance Scheduled</p>
                  <p className="text-xs text-blue-800 mt-1">Neon migration scheduled for 02:00 UTC Tuesday.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
