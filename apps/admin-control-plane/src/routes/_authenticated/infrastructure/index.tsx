import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/infrastructure/')({
  component: Infrastructure,
})

function Infrastructure() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header>
        <p className="island-kicker mb-2">Systems Monitoring</p>
        <h1 className="display-title text-4xl font-bold tracking-tight text-[var(--sea-ink)]">
          Infrastructure Health
        </h1>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'API Gateway', status: 'Operational', latency: '42ms', color: 'emerald' },
          { label: 'Primary DB', status: 'Operational', latency: '12ms', color: 'emerald' },
          { label: 'Edge Cache', status: 'Operational', latency: '5ms', color: 'emerald' },
          { label: 'Auth Service', status: 'Degraded', latency: '180ms', color: 'amber' },
        ].map((service) => (
          <div key={service.label} className="island-shell rounded-3xl p-5">
            <div className="flex justify-between items-start mb-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--sea-ink-soft)]">{service.label}</p>
              <span className={`h-2 w-2 rounded-full bg-${service.color}-500 shadow-[0_0_8px_rgba(var(--${service.color}-500-rgb),0.5)]`} />
            </div>
            <p className="text-lg font-bold text-[var(--sea-ink)]">{service.status}</p>
            <p className="text-xs text-[var(--sea-ink-soft)] mt-1">Latency: {service.latency}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <section className="lg:col-span-2 island-shell rounded-[2rem] p-8">
          <h3 className="mb-6 text-xl font-bold text-[var(--sea-ink)]">Serverless Function Usage</h3>
          <div className="h-64 flex items-end justify-between gap-2 px-2">
            {[40, 55, 45, 70, 85, 60, 75, 90, 65, 50, 45, 60].map((h, i) => (
              <div 
                key={i} 
                className="w-full bg-[var(--lagoon)] opacity-40 rounded-t-lg transition-all hover:opacity-80 group relative"
                style={{ height: `${h}%` }}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[var(--sea-ink)] text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {h}k reqs
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between text-[10px] font-bold uppercase tracking-widest text-[var(--sea-ink-soft)] border-t border-[var(--line)] pt-4">
            <span>00:00</span>
            <span>06:00</span>
            <span>12:00</span>
            <span>18:00</span>
            <span>23:59</span>
          </div>
        </section>

        <section className="island-shell rounded-[2rem] p-8">
          <h3 className="mb-6 text-xl font-bold text-[var(--sea-ink)]">Database Health</h3>
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-white/40 border border-[var(--line)]">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--sea-ink-soft)]">Connection Pooler</p>
              <div className="mt-2 flex items-baseline justify-between">
                <p className="text-2xl font-bold text-[var(--sea-ink)]">84%</p>
                <span className="text-xs font-bold text-amber-600">High Load</span>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-white/40 border border-[var(--line)]">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--sea-ink-soft)]">CPU Utilization</p>
              <div className="mt-2 flex items-baseline justify-between">
                <p className="text-2xl font-bold text-[var(--sea-ink)]">12.4%</p>
                <span className="text-xs font-bold text-emerald-600">Healthy</span>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-white/40 border border-[var(--line)]">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--sea-ink-soft)]">Storage Used</p>
              <div className="mt-2 flex items-baseline justify-between">
                <p className="text-2xl font-bold text-[var(--sea-ink)]">1.2 TB</p>
                <span className="text-xs font-bold text-[var(--sea-ink-soft)]">48% Cap</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
