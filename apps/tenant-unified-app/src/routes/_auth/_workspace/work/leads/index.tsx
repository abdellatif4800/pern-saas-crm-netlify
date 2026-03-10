import { createFileRoute, Link } from '@tanstack/react-router'
import { Plus, Search, Filter, MoreHorizontal, UserPlus, ChevronDown } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/_auth/_workspace/work/leads/')({
  component: LeadsList,
})

// Mock Team for reassignment
const teamMembers = [
  { id: 'user-1', name: 'Sarah Jenkins' },
  { id: 'user-2', name: 'Mike Kowalski' },
  { id: 'user-3', name: 'Amy Lee' },
]

function LeadsList() {
  const userRole = 'ADMIN' // Mocked current user role

  const handleReassign = (leadId: string, newUserId: string) => {
    console.log(`Reassigning lead ${leadId} to user ${newUserId}`)
    // API call: POST /api/workspace/reassign
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="island-kicker mb-1">Pipeline Growth</p>
          <h1 className="display-title text-4xl font-bold tracking-tight text-[var(--sea-ink)]">
            Leads Management
          </h1>
        </div>
        <button className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--lagoon)] px-6 py-2.5 text-sm font-bold text-[var(--sea-ink)] shadow-lg transition hover:bg-[var(--lagoon-deep)] hover:-translate-y-0.5">
          <UserPlus size={18} />
          <span>Capture New Lead</span>
        </button>
      </header>

      {/* Toolbar */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1 group">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--sea-ink-soft)] group-focus-within:text-[var(--lagoon-deep)]" />
          <input 
            type="text" 
            placeholder="Search leads by name, email, or company..." 
            className="w-full rounded-2xl border border-[var(--line)] bg-white/40 px-10 py-2.5 text-sm focus:bg-white focus:border-[var(--lagoon-deep)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)] transition-all shadow-sm"
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 rounded-2xl border border-[var(--line)] bg-white/40 px-4 py-2.5 text-sm font-semibold text-[var(--sea-ink-soft)] hover:bg-white/60">
            <Filter size={16} />
            Filter
          </button>
        </div>
      </section>

      {/* Table */}
      <section className="island-shell overflow-hidden rounded-[2rem]">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--line)] bg-white/30 text-xs font-bold uppercase tracking-wider text-[var(--sea-ink-soft)]">
                <th className="px-6 py-5">Contact</th>
                <th className="px-6 py-5">Source</th>
                <th className="px-6 py-5">Assigned To</th>
                <th className="px-6 py-5">Status</th>
                <th className="px-6 py-5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {[
                { id: '1', name: 'Robert Fox', company: 'TechStack Inc', email: 'robert@techstack.io', source: 'Website', assignedTo: { id: 'user-1', name: 'Sarah J.' }, status: 'New' },
                { id: '2', name: 'Jane Cooper', company: 'Global Solutions', email: 'jane@global.com', source: 'LinkedIn', assignedTo: { id: 'user-2', name: 'Mike K.' }, status: 'Contacted' },
                { id: '3', name: 'Wade Warren', company: 'Skyline Corp', email: 'wade@skyline.io', source: 'Referral', assignedTo: { id: 'user-1', name: 'Sarah J.' }, status: 'Qualified' },
              ].map((lead) => (
                <tr key={lead.id} className="text-sm transition-colors hover:bg-white/40">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-[var(--sand)] flex items-center justify-center text-[var(--palm)] font-bold text-xs shadow-inner">
                        {lead.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <Link to={`/work/leads/${lead.id}`} className="font-bold text-[var(--sea-ink)] hover:text-[var(--lagoon-deep)] transition-colors">
                          {lead.name}
                        </Link>
                        <p className="text-[10px] text-[var(--sea-ink-soft)] font-medium uppercase tracking-tight mt-0.5">{lead.company}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-[11px] font-bold text-[var(--sea-ink-soft)] bg-[var(--foam)] border border-[var(--line)] px-2 py-1 rounded-lg">
                      {lead.source}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    {userRole === 'ADMIN' ? (
                      <div className="relative inline-block group">
                        <select
                          className="appearance-none bg-white/50 border border-[var(--line)] rounded-xl px-4 py-1.5 pr-8 text-xs font-bold text-[var(--sea-ink)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)] cursor-pointer"
                          value={lead.assignedTo.id}
                          onChange={(e) => handleReassign(lead.id, e.target.value)}
                        >
                          {teamMembers.map(m => (
                            <option key={m.id} value={m.id}>{m.name}</option>
                          ))}
                        </select>
                        <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--sea-ink-soft)]" />
                      </div>
                    ) : (
                      <span className="text-xs font-bold text-[var(--sea-ink)]">{lead.assignedTo.name}</span>
                    )}
                  </td>
                  <td className="px-6 py-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide bg-amber-100 text-amber-700">
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <button className="text-[var(--lagoon-deep)] hover:text-[var(--lagoon)] font-bold text-xs underline decoration-2 underline-offset-4">
                      Manage
                    </button>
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
