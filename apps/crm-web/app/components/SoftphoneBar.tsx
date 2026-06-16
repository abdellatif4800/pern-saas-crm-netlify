import { Phone, PhoneOff, Clock } from "lucide-react";
import { useState, useEffect } from "react";

interface SoftphoneBarProps {
  activeCall: { contactName: string; phone: string; callSid: string } | null;
  onHangUp: () => void;
}

export default function SoftphoneBar({
  activeCall,
  onHangUp,
}: SoftphoneBarProps) {
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!activeCall) {
      setDuration(0);
      return;
    }
    const interval = setInterval(() => setDuration((d) => d + 1), 1000);
    return () => clearInterval(interval);
  }, [activeCall]);

  if (!activeCall) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-4 rounded-2xl bg-[var(--lagoon)] px-6 py-4 text-[var(--sea-ink)] shadow-2xl animate-in slide-in-from-bottom-4 fade-in duration-300">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center animate-pulse">
          <Phone size={20} />
        </div>
        <div>
          <p className="text-sm font-bold">{activeCall.contactName}</p>
          <p className="text-xs opacity-80">{activeCall.phone}</p>
        </div>
      </div>
      <div className="flex items-center gap-1.5 text-sm font-mono">
        <Clock size={14} />
        <span>{formatTime(duration)}</span>
      </div>
      <button
        onClick={onHangUp}
        className="h-10 w-10 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center text-white transition-colors"
      >
        <PhoneOff size={18} />
      </button>
    </div>
  );
}
