import { useDraggable } from '@dnd-kit/react';
import { MoreVertical, UserCircle } from 'lucide-react';
import { useEffect } from 'react';

export function DealCard({ deal }) {
  const { ref, isDragging } = useDraggable({ id: deal.id });
  return (
    <div
      ref={ref}
      className={`island-shell rounded-2xl p-5 group transition hover:scale-[1.02] hover:shadow-xl cursor-grab
        ${isDragging ? 'opacity-50' : ''}`}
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
        <p className="text-sm font-bold text-[var(--lagoon-deep)]">${deal.value.toLocaleString()}</p>
        <div className="flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-white/40 px-2 py-1">
          <UserCircle size={14} className="text-[var(--sea-ink-soft)]" />
          <span className="text-[10px] font-bold text-[var(--sea-ink)]">{deal.assignedTo?.name}</span>
        </div>
      </div>
    </div>
  );
}
