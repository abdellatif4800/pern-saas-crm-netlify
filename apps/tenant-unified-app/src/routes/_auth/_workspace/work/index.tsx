import { createFileRoute } from '@tanstack/react-router'
import { 
  Calendar, 
  Clock, 
  MessageSquare, 
  CheckCircle2, 
  TrendingUp, 
  PhoneCall 
} from 'lucide-react'

export const Route = createFileRoute('/_auth/_workspace/work/')({
  component: ActivityFeed,
})

function ActivityFeed() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex flex-col gap-2">
        <p className="island-kicker">Operational Execution</p>
        <h1 className="display-title text-4xl font-bold tracking-tight text-[var(--sea-ink)]">
          Welcome back, Sarah
        </h1>
        <p className="text-[var(--sea-ink-soft)] text-sm">
          Here's what requires your attention today, March 10.
        </p>
      </header>

      {/* Quick Stats */}
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Pending Tasks', value: '12', icon: CheckCircle2, color: 'emerald' },
          { label: 'Active Deals', value: '08', icon: TrendingUp, color: 'blue' },
          { label: 'New Leads', value: '24', icon: Calendar, color: 'amber' },
          { label: 'Calls Today', value: '05', icon: PhoneCall, color: 'rose' },
        ].map((stat) => (
          <article key={stat.label} className="island-shell rounded-3xl p-5 flex items-center gap-4">
            <div className={`h-10 w-10 rounded-2xl bg-${stat.color}-100 flex items-center justify-center text-${stat.color}-600 shadow-sm`}>
              <stat.icon size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--sea-ink-soft)]">{stat.label}</p>
              <h3 className="text-xl font-bold text-[var(--sea-ink)]">{stat.value}</h3>
            </div>
          </article>
        ))}
      </section>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Timeline / Feed */}
        <section className="lg:col-span-2 space-y-6">
          <div className="island-shell rounded-[2rem] p-8">
            <h3 className="mb-6 text-xl font-bold text-[var(--sea-ink)] flex items-center gap-2">
              <Clock size={20} className="text-[var(--lagoon-deep)]" />
              Recent Activities
            </h3>
            <div className="space-y-8 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-px before:bg-[var(--line)]">
              {[
                { type: 'note', title: 'New Note on Acme Corp Deal', desc: 'Discussed Q3 pricing strategy with the CTO. They seem interested in the Enterprise tier.', time: '42m ago', user: 'You' },
                { type: 'lead', title: 'New Lead: TechFlow Systems', desc: 'Inbound lead from the website contact form. High intent.', time: '2h ago', user: 'System' },
                { type: 'call', title: 'Call Completed: David Miller', desc: 'Discovery call went well. Scheduled a demo for Friday.', time: '4h ago', user: 'You' },
                { type: 'status', title: 'Deal Stage Changed', desc: 'Project "Green Horizon" moved from Discovery to Negotiation.', time: 'Yesterday', user: 'Sarah Jenkins' },
              ].map((item, i) => (
                <div key={i} className="relative pl-10">
                  <div className="absolute left-0 top-1 h-6 w-6 rounded-full bg-white border-2 border-[var(--line)] flex items-center justify-center z-10">
                    <div className="h-1.5 w-1.5 rounded-full bg-[var(--lagoon)]" />
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h4 className="text-sm font-bold text-[var(--sea-ink)]">{item.title}</h4>
                      <p className="text-xs text-[var(--sea-ink-soft)] mt-1 leading-relaxed">{item.desc}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[10px] font-bold text-[var(--lagoon-deep)] uppercase tracking-widest">{item.user}</span>
                        <span className="h-1 w-1 rounded-full bg-[var(--line)]" />
                        <span className="text-[10px] text-[var(--sea-ink-soft)] font-medium">{item.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Action Sidebar */}
        <section className="space-y-8">
          <div className="island-shell rounded-[2rem] p-8 bg-[linear-gradient(135deg,rgba(79,184,178,0.1),transparent)]">
            <h3 className="mb-6 text-lg font-bold text-[var(--sea-ink)]">Upcoming Follow-ups</h3>
            <div className="space-y-4">
              {[
                { name: 'Michael Chen', company: 'Global Logistics', time: '14:30 PM' },
                { name: 'Sarah O\'Connor', company: 'Bright Future Inc', time: '16:00 PM' },
              ].map((followup, i) => (
                <div key={i} className="rounded-2xl border border-[var(--line)] bg-white/40 p-4 transition hover:border-[var(--lagoon)] hover:-translate-y-0.5 group">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase">{followup.time}</span>
                    <PhoneCall size={14} className="text-[var(--sea-ink-soft)] group-hover:text-[var(--lagoon-deep)]" />
                  </div>
                  <p className="font-bold text-[var(--sea-ink)] text-sm">{followup.name}</p>
                  <p className="text-[11px] text-[var(--sea-ink-soft)] font-medium">{followup.company}</p>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 rounded-xl border-2 border-dashed border-[var(--line)] py-3 text-xs font-bold text-[var(--sea-ink-soft)] hover:border-[var(--lagoon-deep)] hover:text-[var(--lagoon-deep)] transition-all">
              + Schedule Follow-up
            </button>
          </div>

          <div className="island-shell rounded-[2rem] p-8">
            <h3 className="mb-4 text-lg font-bold text-[var(--sea-ink)]">Team Pulse</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-[10px] font-bold">MK</div>
                <div>
                  <p className="text-xs font-bold text-[var(--sea-ink)] leading-none">Mike Kowalski</p>
                  <p className="text-[10px] text-[var(--sea-ink-soft)] mt-1">Closed a $12k deal</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-[10px] font-bold">AL</div>
                <div>
                  <p className="text-xs font-bold text-[var(--sea-ink)] leading-none">Amy Lee</p>
                  <p className="text-[10px] text-[var(--sea-ink-soft)] mt-1">Added 5 new leads</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
