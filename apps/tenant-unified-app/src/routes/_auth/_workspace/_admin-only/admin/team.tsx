import { createFileRoute } from '@tanstack/react-router'
import { UserPlus, Mail, Shield, MoreVertical } from 'lucide-react'

export const Route = createFileRoute('/_auth/_workspace/_admin-only/admin/team')({
  component: TeamManagement,
})

function TeamManagement() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="island-kicker mb-1">Organization</p>
          <h1 className="display-title text-4xl font-bold tracking-tight text-[var(--sea-ink)]">
            Team Management
          </h1>
        </div>
        <button className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--palm)] px-6 py-2.5 text-sm font-bold text-[var(--bg-base)] shadow-lg transition hover:opacity-90 hover:-translate-y-0.5">
          <UserPlus size={18} />
          <span>Invite Member</span>
        </button>
      </header>

      <section className="island-shell overflow-hidden rounded-[2rem]">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--line)] bg-white/30 text-xs font-bold uppercase tracking-wider text-[var(--sea-ink-soft)]">
                <th className="px-6 py-5">Team Member</th>
                <th className="px-6 py-5">System Role</th>
                <th className="px-6 py-5">Status</th>
                <th className="px-6 py-5">Last Active</th>
                <th className="px-6 py-5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {[
                { name: 'Sarah Jenkins', email: 'sarah.j@acmecorp.com', role: 'Admin', status: 'Active', lastActive: '2m ago' },
                { name: 'Mike Kowalski', email: 'mike.k@acmecorp.com', role: 'Employee', status: 'Active', lastActive: '1h ago' },
                { name: 'Amy Lee', email: 'amy.l@acmecorp.com', role: 'Employee', status: 'Away', lastActive: '4h ago' },
                { name: 'David Miller', email: 'david.m@acmecorp.com', role: 'Employee', status: 'Offline', lastActive: '2 days ago' },
                { name: 'John Wilson', email: 'john.w@acmecorp.com', role: 'Viewer', status: 'Pending', lastActive: 'Never' },
              ].map((member, i) => (
                <tr key={i} className="text-sm transition-colors hover:bg-white/40">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-[var(--sand)] flex items-center justify-center text-[var(--palm)] font-bold text-xs shadow-inner">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-bold text-[var(--sea-ink)]">{member.name}</p>
                        <p className="text-[10px] text-[var(--sea-ink-soft)] font-medium mt-0.5">{member.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <Shield size={14} className={member.role === 'Admin' ? 'text-[var(--palm)]' : 'text-[var(--sea-ink-soft)]'} />
                      <span className={`text-xs font-bold ${member.role === 'Admin' ? 'text-[var(--palm)]' : 'text-[var(--sea-ink)]'}`}>
                        {member.role}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
                      member.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 
                      member.status === 'Away' ? 'bg-amber-100 text-amber-700' : 
                      member.status === 'Pending' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${
                        member.status === 'Active' ? 'bg-emerald-500' : 
                        member.status === 'Away' ? 'bg-amber-500' : 
                        member.status === 'Pending' ? 'bg-blue-500' : 'bg-slate-500'
                      }`} />
                      {member.status}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-[var(--sea-ink-soft)] font-medium text-xs">{member.lastActive}</td>
                  <td className="px-6 py-5">
                    <button className="text-[var(--sea-ink-soft)] hover:text-[var(--sea-ink)]">
                      <MoreVertical size={18} />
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
