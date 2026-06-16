import { Phone, Clock, TrendingUp, Users } from "lucide-react";
import { useLoaderData } from "react-router";
import type { Route } from "./+types/call-analytics";

export async function loader({ request }: Route.LoaderArgs) {
  const cookieHeader = request.headers.get("cookie");
  const res = await fetch(`${import.meta.env.VITE_API_URL}/voice/analytics`, {
    headers: { cookie: cookieHeader ?? "" },
  });
  const analytics = await res.json();
  return { analytics };
}

export default function CallAnalytics() {
  const { analytics } = useLoaderData<typeof loader>();

  const formatDuration = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
  };

  const stats = [
    {
      label: "Total Calls",
      value: analytics.totalCalls,
      icon: Phone,
      color: "bg-[var(--lagoon)]",
    },
    {
      label: "Completed",
      value: analytics.completedCalls,
      icon: TrendingUp,
      color: "bg-emerald-500",
    },
    {
      label: "Total Duration",
      value: formatDuration(analytics.totalDurationSeconds),
      icon: Clock,
      color: "bg-amber-500",
    },
    {
      label: "Avg per Agent",
      value:
        analytics.byAgent.length > 0
          ? (analytics.totalCalls / analytics.byAgent.length).toFixed(1)
          : "0",
      icon: Users,
      color: "bg-indigo-500",
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header>
        <p className="island-kicker mb-1">Insights</p>
        <h1 className="display-title text-4xl font-bold tracking-tight text-[var(--sea-ink)]">
          Call Analytics
        </h1>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="island-shell rounded-2xl p-5 flex items-center gap-4"
          >
            <div
              className={`h-12 w-12 rounded-xl ${stat.color} flex items-center justify-center text-white`}
            >
              <stat.icon size={22} />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--sea-ink-soft)]">
                {stat.label}
              </p>
              <p className="text-xl font-bold text-[var(--sea-ink)]">
                {stat.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {analytics.byStatus.length > 0 && (
        <div className="island-shell rounded-2xl p-6">
          <h2 className="text-lg font-bold text-[var(--sea-ink)] mb-4">
            Calls by Status
          </h2>
          <div className="space-y-3">
            {analytics.byStatus.map(
              (item: { status: string; _count: number }) => (
                <div key={item.status} className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-[var(--sea-ink)] w-32">
                    {item.status}
                  </span>
                  <div className="flex-1 h-3 rounded-full bg-[var(--surface-strong)] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[var(--lagoon)]"
                      style={{
                        width: `${(item._count / analytics.totalCalls) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="text-sm font-bold text-[var(--sea-ink)] w-12 text-right">
                    {item._count}
                  </span>
                </div>
              ),
            )}
          </div>
        </div>
      )}
    </div>
  );
}
