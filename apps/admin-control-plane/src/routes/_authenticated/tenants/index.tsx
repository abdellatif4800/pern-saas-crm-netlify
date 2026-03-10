import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/tenants/')({
  component: TenantsList,
})

function TenantsList() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="island-kicker mb-2">Management</p>
          <h1 className="display-title text-4xl font-bold tracking-tight text-[var(--sea-ink)]">
            Tenant Directory
          </h1>
        </div>
        <Link
          to="/tenants/new"
          className="inline-flex w-fit items-center justify-center rounded-full bg-[var(--lagoon)] px-6 py-2.5 text-sm font-bold text-[var(--sea-ink)] shadow-lg transition hover:bg-[var(--lagoon-deep)] hover:-translate-y-0.5"
        >
          Provision New Tenant
        </Link>
      </header>

      <section className="island-shell overflow-hidden rounded-[2rem]">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--line)] bg-white/30 text-xs font-bold uppercase tracking-wider text-[var(--sea-ink-soft)]">
                <th className="px-6 py-5">Organization Name</th>
                <th className="px-6 py-5">System Status</th>
                <th className="px-6 py-5">Industry</th>
                <th className="px-6 py-5">Billing Status</th>
                <th className="px-6 py-5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {[
                { id: '1', name: 'Acme Corp', status: 'Active', industry: 'Manufacturing', billing: 'Paid' },
                { id: '2', name: 'Globex', status: 'Active', industry: 'Infrastructure', billing: 'Paid' },
                { id: '3', name: 'Soylent Corp', status: 'Pending', industry: 'Food & Beverage', billing: 'Unpaid' },
                { id: '4', name: 'Wayne Ent', status: 'Suspended', industry: 'Technology', billing: 'N/A' },
                { id: '5', name: 'Initech', status: 'Active', industry: 'Software', billing: 'Paid' },
              ].map((tenant) => (
                <tr key={tenant.id} className="text-sm transition-colors hover:bg-white/40">
                  <td className="px-6 py-5">
                    <p className="font-bold text-[var(--sea-ink)]">{tenant.name}</p>
                    <p className="text-[10px] text-[var(--sea-ink-soft)] uppercase tracking-tight">ID: {tenant.id.padStart(4, '0')}</p>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
                      tenant.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 
                      tenant.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                    }`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${
                        tenant.status === 'Active' ? 'bg-emerald-500' : 
                        tenant.status === 'Pending' ? 'bg-amber-500' : 'bg-rose-500'
                      }`} />
                      {tenant.status}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-[var(--sea-ink-soft)] font-medium">{tenant.industry}</td>
                  <td className="px-6 py-5 text-[var(--sea-ink-soft)]">
                    <span className="flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--lagoon)]"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
                      {tenant.billing}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex gap-3">
                      <Link 
                        to={`/tenants/${tenant.id}`}
                        className="text-[var(--lagoon-deep)] hover:text-[var(--lagoon)] font-bold text-xs underline decoration-2 underline-offset-4"
                      >
                        Manage
                      </Link>
                      <button className="text-[var(--sea-ink-soft)] hover:text-[var(--sea-ink)] font-bold text-xs underline decoration-2 underline-offset-4">
                        Impersonate
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
