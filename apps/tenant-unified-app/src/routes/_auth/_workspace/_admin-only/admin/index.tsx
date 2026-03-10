import { createFileRoute } from '@tanstack/react-router'
import { 
  TrendingUp, 
  Users, 
  Target, 
  ArrowUpRight, 
  ArrowDownRight, 
  Zap,
  BarChart,
  PieChart
} from 'lucide-react'

export const Route = createFileRoute('/_auth/_workspace/_admin-only/admin/')({
  component: TenantAnalytics,
})

function TenantAnalytics() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header>
        <p className="island-kicker mb-1">Management Insights</p>
        <h1 className="display-title text-4xl font-bold tracking-tight text-[var(--sea-ink)]">
          Tenant Analytics
        </h1>
        <p className="text-[var(--sea-ink-soft)] text-sm">
          Performance overview for Acme Corp.
        </p>
      </header>

      {/* Admin KPIs */}
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Revenue', value: '$842,500', change: '+18.2%', trend: 'up' },
          { label: 'Avg. Deal Size', value: '$24,000', change: '+5.4%', trend: 'up' },
          { label: 'Lead Conversion', value: '14.8%', change: '-2.1%', trend: 'down' },
          { label: 'Sales Velocity', value: '18 Days', change: '+2 Days', trend: 'up' },
        ].map((stat) => (
          <article key={stat.label} className="island-shell rounded-3xl p-6">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--sea-ink-soft)]">{stat.label}</p>
            <div className="mt-4 flex items-baseline justify-between">
              <h2 className="text-2xl font-bold text-[var(--sea-ink)]">{stat.value}</h2>
              <span className={`flex items-center gap-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                stat.trend === 'up' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
              }`}>
                {stat.trend === 'up' ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                {stat.change}
              </span>
            </div>
          </article>
        ))}
      </section>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Sales Performance Chart Placeholder */}
        <section className="island-shell rounded-[2rem] p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-[var(--sea-ink)] flex items-center gap-2">
              <BarChart size={18} className="text-[var(--lagoon-deep)]" />
              Monthly Sales Performance
            </h3>
            <select className="text-[10px] font-bold uppercase tracking-widest bg-white/40 border border-[var(--line)] rounded-lg px-2 py-1">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="h-64 flex items-end justify-between gap-4 px-2">
            {[30, 45, 60, 55, 80, 95].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                <div 
                  className="w-full bg-[var(--lagoon)] opacity-40 rounded-t-xl transition-all group-hover:opacity-80 relative"
                  style={{ height: `${h}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[var(--sea-ink)] text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    ${h}k
                  </div>
                </div>
                <span className="text-[10px] font-bold text-[var(--sea-ink-soft)]">M{i+1}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Pipeline Velocity */}
        <section className="island-shell rounded-[2rem] p-8">
          <h3 className="text-lg font-bold text-[var(--sea-ink)] mb-8 flex items-center gap-2">
            <Zap size={18} className="text-amber-500" />
            Conversion Funnel
          </h3>
          <div className="space-y-6">
            {[
              { label: 'Leads Captured', count: '1,248', percentage: 100, color: 'bg-blue-400' },
              { label: 'Contacted', count: '842', percentage: 67, color: 'bg-indigo-400' },
              { label: 'Qualified', count: '312', percentage: 25, color: 'bg-purple-400' },
              { label: 'Closed Won', count: '184', percentage: 14, color: 'bg-emerald-400' },
            ].map((step, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-[var(--sea-ink)]">{step.label}</span>
                  <div className="flex gap-4">
                    <span className="text-[var(--sea-ink-soft)]">{step.count}</span>
                    <span className="text-[var(--lagoon-deep)] w-10 text-right">{step.percentage}%</span>
                  </div>
                </div>
                <div className="h-2 w-full bg-[var(--line)] rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${step.color} opacity-80`} 
                    style={{ width: `${step.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Team Leaderboard */}
      <section className="island-shell rounded-[2rem] p-8">
        <h3 className="text-lg font-bold text-[var(--sea-ink)] mb-6 flex items-center gap-2">
          <PieChart size={18} className="text-rose-500" />
          Top Performers
        </h3>
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { name: 'Sarah Jenkins', deals: 42, revenue: '$148k', score: 98 },
            { name: 'Mike Kowalski', deals: 38, revenue: '$124k', score: 92 },
            { name: 'Amy Lee', deals: 31, revenue: '$98k', score: 88 },
          ].map((member, i) => (
            <div key={i} className="rounded-2xl border border-[var(--line)] bg-white/40 p-4 flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-[var(--sand)] flex items-center justify-center text-[var(--palm)] font-bold">
                {member.name[0]}
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--sea-ink)]">{member.name}</p>
                <p className="text-[10px] text-[var(--sea-ink-soft)] font-semibold mt-0.5">{member.deals} deals • {member.revenue}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
