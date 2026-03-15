import { DollarSign, MoreVertical, Plus, UserCircle } from 'lucide-react'
import { useEffect, useRef, useState } from 'react';
import { DragDropProvider, useDraggable, useDroppable } from '@dnd-kit/react';
import { DealStage } from '~/dndKitSetup/DealStage';
import { useFetcher, useLoaderData } from 'react-router';
import type { Route } from './+types/deals';

const stages = [
  { id: 'DISCOVERY', label: 'Discovery', color: 'bg-blue-500' },
  { id: 'PROPOSAL', label: 'Proposal Sent', color: 'bg-amber-500' },
  { id: 'NEGOTIATION', label: 'Negotiation', color: 'bg-indigo-500' },
  { id: 'CLOSED_WON', label: 'Closing Won', color: 'bg-emerald-500' },
  { id: 'CLOSED_LOST', label: 'Closing Lost', color: 'bg-emerald-500' },
]


export async function loader({ request }: Route.LoaderArgs) {
  const cookieHeader = request.headers.get("cookie");
  const dealsRes = await fetch(`${import.meta.env.VITE_API_URL}/deals`, {
    headers: { cookie: cookieHeader ?? "" },
  });
  const deals = await dealsRes.json();
  return { deals };
}

export const action = async ({ request }: Route.ActionArgs) => {
  const cookieHeader = request.headers.get("cookie");
  const body = await request.json();


  switch (body.intent) {
    case "changeStage": {
      const { dealId, stage } = body;
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/deals/${dealId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            cookie: cookieHeader ?? "",
          },
          body: JSON.stringify({ stage: stage }),
        },
      );
      return await res.json();
    }

    default:
      throw new Error(`Unknown intent: ${body.intent}`);
  }


}

export default function DealsPipeline() {
  const fetcher = useFetcher();

  const { deals: initialDeals } = useLoaderData<typeof loader>();

  // ✅ track each deal's stage in a map
  const [dealStages, setDealStages] = useState<Record<string, string>>(
    () => Object.fromEntries(initialDeals.map(d => [d.id, d.stage]))
  );

  // ✅ derive deals per stage from the map
  const getStageDeals = (stageId: string) =>
    initialDeals.filter(d => dealStages[d.id] === stageId);

  const weightedTotal = initialDeals.reduce((sum, d) => {
    return sum + d.value * (d.probability / 100);
  }, 0);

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
              <p className="text-sm font-bold text-[var(--sea-ink)]">${weightedTotal.toLocaleString()}</p>
            </div>
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--lagoon)] px-6 py-2.5 text-sm font-bold text-[var(--sea-ink)] shadow-lg transition hover:bg-[var(--lagoon-deep)] hover:-translate-y-0.5">
            <Plus size={18} />
            <span>Create Deal</span>
          </button>
        </div>
      </header>

      {/* ✅ Single DragDropProvider wrapping ALL columns */}
      <DragDropProvider
        onDragEnd={(event) => {
          if (event.canceled) return;
          const { source, target } = event.operation;
          if (!target) return; // dropped outside — keep current stage

          setDealStages(prev => ({
            ...prev,
            [source.id]: target.id, // move deal to new stage
          }));

          const dealId = source.id;
          const stage = target.id;

          fetcher.submit(
            { intent: "changeStage", dealId, stage },
            { method: "PATCH", encType: "application/json" },
          );

          // console.log(`Moved deal ${source.id} to stage ${target.id}`);
        }}
      >
        <section className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide">
          {stages.map((stage) => (
            <DealStage
              key={stage.id}
              stage={stage}
              deals={getStageDeals(stage.id)}
            />
          ))}
        </section>
      </DragDropProvider>
    </div>
  );
}
