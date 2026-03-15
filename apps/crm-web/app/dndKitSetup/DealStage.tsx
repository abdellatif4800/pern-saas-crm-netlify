import { useDroppable } from '@dnd-kit/react';
import { useEffect } from 'react';
import { DealCard } from './DealCard';



export function DealStage({ stage, deals }) {
  const { ref, isOver } = useDroppable({ id: stage.id });
  const stageTotal = deals.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="flex-shrink-0 w-80 flex flex-col gap-4">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${stage.color}`} />
          <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--sea-ink)]">{stage.label}</h3>
          <span className="text-[10px] font-bold text-[var(--sea-ink-soft)] bg-[var(--line)] px-2 py-0.5 rounded-full">
            {deals.length}
          </span>
        </div>
        <p className="text-[10px] font-bold text-[var(--sea-ink-soft)]">${stageTotal.toLocaleString()}</p>
      </div>

      <div
        ref={ref}
        className={`flex-1 flex flex-col gap-4 min-h-[500px] p-2 rounded-[2rem] border border-dashed transition
          ${isOver
            ? 'bg-white/40 border-[var(--lagoon)]'
            : 'bg-white/20 border-[var(--line)]'
          }`}
      >
        {deals.map((deal) => (
          <DealCard key={deal.id} deal={deal} />
        ))}
      </div>
    </div>
  );
}
