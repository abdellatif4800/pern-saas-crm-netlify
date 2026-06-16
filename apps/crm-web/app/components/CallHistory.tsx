import { PhoneIncoming, PhoneOutgoing, Clock } from "lucide-react";

interface CallEntry {
  id: string;
  to: string;
  from: string;
  duration: number;
  status: string;
  direction: string;
  createdAt: string;
  agent?: { name: string | null };
}

interface CallHistoryProps {
  calls: CallEntry[];
}

export default function CallHistory({ calls }: CallHistoryProps) {
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
  };

  const formatDate = (iso: string) => {
    return new Date(iso).toLocaleString();
  };

  if (calls.length === 0) {
    return (
      <div className="text-center py-8 text-[var(--sea-ink-soft)] text-sm">
        No calls yet
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {calls.map((call) => (
        <div
          key={call.id}
          className="flex items-center gap-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3"
        >
          <div
            className={`h-9 w-9 rounded-full flex items-center justify-center ${
              call.direction === "outbound"
                ? "bg-emerald-100 text-emerald-600"
                : "bg-blue-100 text-blue-600"
            }`}
          >
            {call.direction === "outbound" ? (
              <PhoneOutgoing size={16} />
            ) : (
              <PhoneIncoming size={16} />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-[var(--sea-ink)] truncate">
              {call.direction === "outbound" ? call.to : call.from}
            </p>
            <p className="text-xs text-[var(--sea-ink-soft)]">
              {formatDate(call.createdAt)}
            </p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 text-xs text-[var(--sea-ink-soft)]">
              <Clock size={12} />
              <span>{formatDuration(call.duration)}</span>
            </div>
            <span
              className={`text-[10px] font-bold uppercase ${
                call.status === "completed"
                  ? "text-emerald-600"
                  : call.status === "failed"
                    ? "text-red-600"
                    : "text-amber-600"
              }`}
            >
              {call.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
