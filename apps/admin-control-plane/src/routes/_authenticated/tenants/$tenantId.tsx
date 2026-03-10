import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/tenants/$tenantId')({
  component: TenantDetails,
})

function TenantDetails() {
  const { tenantId } = Route.useParams()

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            to="/tenants"
            className="group flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-white/40 text-[var(--sea-ink-soft)] transition hover:bg-white/60"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition group-hover:-translate-x-0.5"><path d="m15 18-6-6 6-6"/></svg>
          </Link>
          <div>
            <p className="island-kicker mb-1">Tenant ID: {tenantId}</p>
            <h1 className="display-title text-4xl font-bold tracking-tight text-[var(--sea-ink)]">
              Acme Corp
            </h1>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="rounded-full border border-[var(--line)] bg-white/40 px-6 py-2.5 text-sm font-semibold text-[var(--sea-ink-soft)] transition hover:bg-white/60">
            Deactivate
          </button>
          <button className="rounded-full bg-[var(--lagoon)] px-6 py-2.5 text-sm font-bold text-[var(--sea-ink)] shadow-lg transition hover:bg-[var(--lagoon-deep)] hover:-translate-y-0.5">
            Impersonate Admin
          </button>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Sidebar Info */}
        <section className="space-y-8">
          <div className="island-shell rounded-[2rem] p-8">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-[var(--sea-ink-soft)]">Organization Info</h3>
            <dl className="space-y-4">
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-wider text-[var(--sea-ink-soft)]">Primary Admin</dt>
                <dd className="text-sm font-bold text-[var(--sea-ink)]">john@acmecorp.com</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-wider text-[var(--sea-ink-soft)]">Industry</dt>
                <dd className="text-sm font-bold text-[var(--sea-ink)]">Manufacturing</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-wider text-[var(--sea-ink-soft)]">Plan</dt>
                <dd className="text-sm font-bold text-[var(--lagoon-deep)]">Enterprise Tier</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-wider text-[var(--sea-ink-soft)]">Joined</dt>
                <dd className="text-sm font-bold text-[var(--sea-ink)]">October 14, 2025</dd>
              </div>
            </dl>
          </div>

          <div className="island-shell rounded-[2rem] p-8">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-[var(--sea-ink-soft)]">Usage Quotas</h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[var(--sea-ink-soft)]">Active Users</span>
                  <span className="text-[var(--sea-ink)]">42 / 100</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/30 overflow-hidden">
                  <div className="h-full w-[42%] bg-[var(--lagoon)] rounded-full" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[var(--sea-ink-soft)]">Active Leads</span>
                  <span className="text-[var(--sea-ink)]">1,240 / 5,000</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/30 overflow-hidden">
                  <div className="h-full w-[24.8%] bg-[var(--lagoon)] rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="lg:col-span-2 space-y-8">
          <div className="island-shell rounded-[2rem] p-8 sm:p-10">
            <h3 className="mb-6 text-xl font-bold text-[var(--sea-ink)]">Recent Activity Log</h3>
            <div className="space-y-6">
              {[
                { event: 'User Invited', user: 'admin@platform.com', target: 'sarah.l@acmecorp.com', date: '2h ago' },
                { event: 'Billing Updated', user: 'john@acmecorp.com', target: 'Visa ending in 4242', date: 'Yesterday' },
                { event: 'Role Changed', user: 'admin@platform.com', target: 'mike.r (Employee -> Admin)', date: '3 days ago' },
                { event: 'Tenant Provisioned', user: 'system', target: 'Organization: Acme Corp', date: 'Oct 14, 2025' },
              ].map((log, i) => (
                <div key={i} className="flex gap-4 border-l-2 border-[var(--line)] pl-6 py-1">
                  <div className="flex-1">
                    <p className="text-sm font-bold text-[var(--sea-ink)]">{log.event}</p>
                    <p className="text-xs text-[var(--sea-ink-soft)] mt-1">
                      By <span className="font-semibold">{log.user}</span> on <span className="font-semibold">{log.target}</span>
                    </p>
                  </div>
                  <time className="text-[10px] font-bold uppercase tracking-wider text-[var(--sea-ink-soft)]">{log.date}</time>
                </div>
              ))}
            </div>
          </div>

          <div className="island-shell rounded-[2rem] p-8 sm:p-10 bg-[linear-gradient(135deg,rgba(79,184,178,0.05),transparent)]">
            <h3 className="mb-4 text-xl font-bold text-[var(--sea-ink)]">Risk Monitoring</h3>
            <p className="text-sm text-[var(--sea-ink-soft)] leading-relaxed mb-6">
              AI-driven sentiment analysis and usage patterns indicate a <span className="text-emerald-600 font-bold uppercase tracking-wider">Low Churn Risk</span> for this tenant. 
              Engagement has increased by 14% over the last 30 days.
            </p>
            <div className="flex gap-4">
              <button className="flex-1 rounded-xl bg-white/50 border border-[var(--line)] py-3 text-xs font-bold uppercase tracking-widest text-[var(--sea-ink-soft)] transition hover:border-[var(--lagoon)]">
                Export Data
              </button>
              <button className="flex-1 rounded-xl bg-white/50 border border-[var(--line)] py-3 text-xs font-bold uppercase tracking-widest text-[var(--sea-ink-soft)] transition hover:border-[var(--lagoon)]">
                Support Ticket
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
