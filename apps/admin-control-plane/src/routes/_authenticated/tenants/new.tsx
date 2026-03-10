import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/_authenticated/tenants/new')({
  component: NewTenant,
})

function NewTenant() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    industry: '',
    adminEmail: '',
    plan: 'Pro',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement provisioning logic
    console.log('Provisioning tenant:', formData)
    navigate({ to: '/tenants' })
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header>
        <p className="island-kicker mb-2">Provisioning</p>
        <h1 className="display-title text-4xl font-bold tracking-tight text-[var(--sea-ink)]">
          Create New Tenant
        </h1>
        <p className="mt-2 text-[var(--sea-ink-soft)] text-sm">
          Manually bootstrap a new client organization into the platform.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="island-shell rounded-[2rem] p-8 sm:p-12 space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="name" className="text-sm font-bold text-[var(--sea-ink)]">Organization Name</label>
            <input
              id="name"
              type="text"
              required
              className="w-full rounded-xl border border-[var(--line)] bg-white/50 px-4 py-3 text-sm focus:border-[var(--lagoon-deep)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)]"
              placeholder="Acme Industries"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="industry" className="text-sm font-bold text-[var(--sea-ink)]">Industry Vertical</label>
            <select
              id="industry"
              className="w-full rounded-xl border border-[var(--line)] bg-white/50 px-4 py-3 text-sm focus:border-[var(--lagoon-deep)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)] appearance-none"
              value={formData.industry}
              onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
            >
              <option value="">Select Vertical...</option>
              <option value="Technology">Technology</option>
              <option value="Manufacturing">Manufacturing</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Real Estate">Real Estate</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="adminEmail" className="text-sm font-bold text-[var(--sea-ink)]">Primary Admin Email</label>
          <input
            id="adminEmail"
            type="email"
            required
            className="w-full rounded-xl border border-[var(--line)] bg-white/50 px-4 py-3 text-sm focus:border-[var(--lagoon-deep)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)]"
            placeholder="admin@tenant-domain.com"
            value={formData.adminEmail}
            onChange={(e) => setFormData({ ...formData, adminEmail: e.target.value })}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-bold text-[var(--sea-ink)]">Subscription Tier</label>
          <div className="grid grid-cols-3 gap-4">
            {['Starter', 'Pro', 'Enterprise'].map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setFormData({ ...formData, plan: tier })}
                className={`rounded-xl border py-4 text-xs font-bold uppercase tracking-widest transition-all ${
                  formData.plan === tier 
                    ? 'border-[var(--lagoon-deep)] bg-[var(--lagoon)] text-[var(--sea-ink)] shadow-md' 
                    : 'border-[var(--line)] bg-white/40 text-[var(--sea-ink-soft)] hover:border-[var(--lagoon)]'
                }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4 flex gap-4">
          <button
            type="submit"
            className="flex-1 rounded-full bg-[var(--lagoon)] py-3 text-sm font-bold text-[var(--sea-ink)] shadow-lg transition hover:bg-[var(--lagoon-deep)] hover:-translate-y-0.5"
          >
            Provision Account
          </button>
          <button
            type="button"
            onClick={() => navigate({ to: '/tenants' })}
            className="px-8 rounded-full border border-[var(--line)] py-3 text-sm font-semibold text-[var(--sea-ink-soft)] transition hover:bg-white/50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
