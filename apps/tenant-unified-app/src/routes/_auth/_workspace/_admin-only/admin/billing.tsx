import { createFileRoute } from '@tanstack/react-router'
import { CreditCard, Download, ShieldCheck, Zap } from 'lucide-react'

export const Route = createFileRoute('/_auth/_workspace/_admin-only/admin/billing')({
  component: BillingSettings,
})

function BillingSettings() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header>
        <p className="island-kicker mb-1">Financial Operations</p>
        <h1 className="display-title text-4xl font-bold tracking-tight text-[var(--sea-ink)]">
          Billing & Subscription
        </h1>
        <p className="text-[var(--sea-ink-soft)] text-sm">
          Manage your plan, payment methods, and invoice history.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Active Plan */}
        <section className="lg:col-span-2 space-y-8">
          <div className="island-shell rounded-[2rem] p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(79,184,178,0.2),transparent_70%)]" />
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-700">
                  Active Plan
                </span>
                <h3 className="mt-4 text-3xl font-bold text-[var(--sea-ink)]">Enterprise Tier</h3>
                <p className="mt-2 text-[var(--sea-ink-soft)] font-medium">Billed annually • Next renewal Oct 14, 2026</p>
              </div>
              <div className="text-right">
                <p className="text-4xl font-bold text-[var(--sea-ink)]">$1,200</p>
                <p className="text-xs font-bold text-[var(--sea-ink-soft)] uppercase tracking-wider">Per Year</p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { label: 'Seats', value: '42 / 100' },
                { label: 'Storage', value: '1.2 / 5 TB' },
                { label: 'API Usage', value: '85k / 500k' },
              ].map((quota) => (
                <div key={quota.label} className="rounded-2xl border border-[var(--line)] bg-white/40 p-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--sea-ink-soft)]">{quota.label}</p>
                  <p className="mt-1 text-sm font-bold text-[var(--sea-ink)]">{quota.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex gap-4">
              <button className="flex-1 rounded-full bg-[var(--lagoon-deep)] py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[var(--lagoon)] hover:-translate-y-0.5">
                Upgrade Plan
              </button>
              <button className="flex-1 rounded-full border border-[var(--line)] py-3 text-sm font-semibold text-[var(--sea-ink-soft)] transition hover:bg-white/50">
                Cancel Subscription
              </button>
            </div>
          </div>

          <div className="island-shell rounded-[2rem] p-8 sm:p-12">
            <h3 className="text-xl font-bold text-[var(--sea-ink)] mb-6 flex items-center gap-2">
              <Download size={20} className="text-[var(--lagoon-deep)]" />
              Invoice History
            </h3>
            <div className="space-y-4">
              {[
                { date: 'Oct 14, 2025', id: 'INV-2025-001', amount: '$1,200.00', status: 'Paid' },
                { date: 'Oct 14, 2024', id: 'INV-2024-001', amount: '$1,200.00', status: 'Paid' },
              ].map((invoice) => (
                <div key={invoice.id} className="flex items-center justify-between rounded-2xl border border-[var(--line)] bg-white/40 p-4 text-sm">
                  <div className="flex items-center gap-4">
                    <p className="font-bold text-[var(--sea-ink)]">{invoice.date}</p>
                    <p className="text-xs text-[var(--sea-ink-soft)] font-medium uppercase tracking-tight">{invoice.id}</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <p className="font-bold text-[var(--sea-ink)]">{invoice.amount}</p>
                    <button className="text-[var(--lagoon-deep)] hover:text-[var(--lagoon)]">
                      <Download size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Payment Methods */}
        <section className="space-y-8">
          <div className="island-shell rounded-[2rem] p-8">
            <h3 className="text-lg font-bold text-[var(--sea-ink)] mb-6 flex items-center gap-2">
              <CreditCard size={18} className="text-[var(--palm)]" />
              Payment Method
            </h3>
            <div className="rounded-2xl border border-[var(--line)] bg-white/40 p-5">
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="h-10 w-14 rounded-lg bg-slate-900 flex items-center justify-center text-white text-[10px] font-bold">VISA</div>
                  <div>
                    <p className="text-sm font-bold text-[var(--sea-ink)]">•••• 4242</p>
                    <p className="text-[10px] text-[var(--sea-ink-soft)] font-medium uppercase mt-1">Exp 12/28</p>
                  </div>
                </div>
                <button className="text-[10px] font-bold text-[var(--lagoon-deep)] uppercase tracking-wider hover:underline">Edit</button>
              </div>
            </div>
            <button className="w-full mt-4 rounded-xl border-2 border-dashed border-[var(--line)] py-3 text-xs font-bold text-[var(--sea-ink-soft)] hover:border-[var(--lagoon-deep)] transition-all">
              + Add New Card
            </button>
          </div>

          <div className="island-shell rounded-[2rem] p-8 bg-[linear-gradient(135deg,rgba(79,184,178,0.1),transparent)]">
            <h3 className="text-lg font-bold text-[var(--sea-ink)] mb-4">Security Notice</h3>
            <div className="flex gap-3">
              <ShieldCheck size={20} className="text-emerald-500 shrink-0 mt-0.5" />
              <p className="text-xs text-[var(--sea-ink-soft)] leading-relaxed">
                Your payment information is stored securely with Stripe. We do not store full credit card details on our servers.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
