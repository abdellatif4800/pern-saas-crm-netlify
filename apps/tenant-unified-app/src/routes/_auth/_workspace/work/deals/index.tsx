import { createFileRoute } from '@tanstack/react-router'
import { DollarSign, MoreVertical, Plus, UserCircle } from 'lucide-react'

export const Route = createFileRoute('/_auth/_workspace/work/deals/')({
  component: DealsPipeline,
})

const stages = [
  { id: 'discovery', label: 'Discovery', color: 'bg-blue-500' },
  { id: 'proposal', label: 'Proposal Sent', color: 'bg-amber-500' },
  { id: 'negotiation', label: 'Negotiation', color: 'bg-indigo-500' },
  { id: 'closing', label: 'Closing', color: 'bg-emerald-500' },
]

const deals = [
  { id: '1', title: 'TechFlow Enterprise', value: 45000, company: 'TechFlow', stage: 'discovery', probability: 20, assignedTo: 'Sarah J.' },
  { id: '2', title: 'Global Expansion', value: 128000, company: 'Globex', stage: 'proposal', probability: 60, assignedTo: 'Mike K.' },
  { id: '3', title: 'CRM Migration', value: 12000, company: 'Startup Inc', stage: 'discovery', probability: 10, assignedTo: 'Sarah J.' },
  { id: '4', title: 'Security Audit', value: 25000, company: 'BankSecure', stage: 'negotiation', probability: 85, assignedTo: 'Amy L.' },
]

function DealsPipeline() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="island-kicker mb-1">Revenue Forecasting</p>
          <h1 className="display-title text-4xl font-bold tracking-tight text-[var(--sea-ink)]">
            Sales Pipeline
          </h1>
        </div>
        <div className="flex gap-3">
          <div className="island-shell rounded-2xl px-4 py-2 flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
              <DollarSign size={16} />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--sea-ink-soft)]">Weighted Total</p>
              <p className="text-sm font-bold text-[var(--sea-ink)]">$142,350</p>
            </div>
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--lagoon)] px-6 py-2.5 text-sm font-bold text-[var(--sea-ink)] shadow-lg transition hover:bg-[var(--lagoon-deep)] hover:-translate-y-0.5">
            <Plus size={18} />
            <span>Create Deal</span>
          </button>
        </div>
      </header>

      {/* Kanban Board */}
      <section className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide">
        {stages.map((stage) => {
          const stageDeals = deals.filter(d => d.stage === stage.id)
          const stageTotal = stageDeals.reduce((sum, d) => sum + d.value, 0)

          return (
            <div key={stage.id} className="flex-shrink-0 w-80 flex flex-col gap-4">
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${stage.color}`} />
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--sea-ink)]">{stage.label}</h3>
                  <span className="text-[10px] font-bold text-[var(--sea-ink-soft)] bg-[var(--line)] px-2 py-0.5 rounded-full">
                    {stageDeals.length}
                  </span>
                </div>
              </div>

              <div className="flex-1 flex flex-col gap-4 min-h-[500px] p-2 rounded-[2rem] bg-white/20 border border-dashed border-[var(--line)]">
                {stageDeals.map((deal) => (
                  <article 
                    key={deal.id} 
                    className="island-shell rounded-2xl p-5 group transition hover:scale-[1.02] hover:shadow-xl"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--sea-ink-soft)] truncate max-w-[150px]">
                        {deal.company}
                      </p>
                      <button className="text-[var(--sea-ink-soft)] opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreVertical size={14} />
                      </button>
                    </div>
                    <h4 className="font-bold text-[var(--sea-ink)] text-sm mb-4">{deal.title}</h4>
                    
                    <div className="flex items-center justify-between mt-auto">
                      <div>
                        <p className="text-sm font-bold text-[var(--lagoon-deep)]">${deal.value.toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-white/40 px-2 py-1">
                        <UserCircle size={14} className="text-[var(--sea-ink-soft)]" />
                        <span className="text-[10px] font-bold text-[var(--sea-ink)]">{deal.assignedTo}</span>
                      </div>
                    </div>
                    
                    <div className="mt-4 h-1 w-full bg-[var(--line)] rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${stage.color}`} 
                        style={{ width: `${deal.probability}%` }}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )
        })}
      </section>
    </div>
  )
}
