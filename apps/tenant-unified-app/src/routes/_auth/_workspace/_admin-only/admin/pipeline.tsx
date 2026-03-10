import { createFileRoute } from '@tanstack/react-router'
import { Settings, GripVertical, Plus, Trash2 } from 'lucide-react'

export const Route = createFileRoute('/_auth/_workspace/_admin-only/admin/pipeline')({
  component: PipelineSettings,
})

function PipelineSettings() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header>
        <p className="island-kicker mb-1">Customization</p>
        <h1 className="display-title text-4xl font-bold tracking-tight text-[var(--sea-ink)]">
          Pipeline Settings
        </h1>
        <p className="text-[var(--sea-ink-soft)] text-sm">
          Define the exact stages of your sales process.
        </p>
      </header>

      <section className="island-shell rounded-[2rem] p-8 sm:p-12 space-y-8">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-[var(--sea-ink)] flex items-center gap-2">
            <Settings size={20} className="text-[var(--palm)]" />
            Active Deal Stages
          </h3>
          <button className="flex items-center gap-2 rounded-full border border-[var(--palm)] px-4 py-2 text-xs font-bold text-[var(--palm)] hover:bg-[var(--palm)] hover:text-white transition-all">
            <Plus size={16} />
            Add Stage
          </button>
        </div>

        <div className="space-y-4">
          {[
            { id: 1, label: 'Discovery', color: 'bg-blue-500', deals: 4 },
            { id: 2, label: 'Proposal Sent', color: 'bg-amber-500', deals: 2 },
            { id: 3, label: 'Negotiation', color: 'bg-indigo-500', deals: 1 },
            { id: 4, label: 'Closing', color: 'bg-emerald-500', deals: 0 },
          ].map((stage, i) => (
            <div key={stage.id} className="flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-white/40 p-4 group">
              <div className="cursor-grab active:cursor-grabbing text-[var(--sea-ink-soft)] opacity-40 group-hover:opacity-100">
                <GripVertical size={20} />
              </div>
              <div className={`h-8 w-8 rounded-lg ${stage.color} opacity-80`} />
              <div className="flex-1">
                <p className="text-sm font-bold text-[var(--sea-ink)]">{stage.label}</p>
                <p className="text-[10px] text-[var(--sea-ink-soft)] font-medium">Position {i + 1} • {stage.deals} active deals</p>
              </div>
              <div className="flex gap-2">
                <button className="rounded-xl p-2 text-[var(--sea-ink-soft)] hover:bg-white/60">
                  Edit
                </button>
                <button className="rounded-xl p-2 text-rose-400 hover:bg-rose-50 hover:text-rose-600">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-[var(--line)] flex justify-end">
          <button className="rounded-full bg-[var(--palm)] px-8 py-3 text-sm font-bold text-[var(--bg-base)] shadow-lg transition hover:opacity-90 hover:-translate-y-0.5">
            Save Workflow
          </button>
        </div>
      </section>
    </div>
  )
}
