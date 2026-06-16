import { X, Send } from "lucide-react";
import { useState } from "react";

interface SmsModalProps {
  open: boolean;
  onClose: () => void;
  contactPhone: string;
  contactName: string;
  onSend: (body: string) => void;
  sending: boolean;
}

export default function SmsModal({
  open,
  onClose,
  contactPhone,
  contactName,
  onSend,
  sending,
}: SmsModalProps) {
  const [body, setBody] = useState("");

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;
    onSend(body.trim());
    setBody("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-[var(--surface)] p-6 shadow-2xl border border-[var(--line)]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[var(--sea-ink)]">
            Send SMS to {contactName}
          </h2>
          <button
            onClick={onClose}
            className="text-[var(--sea-ink-soft)] hover:text-[var(--sea-ink)]"
          >
            <X size={20} />
          </button>
        </div>
        <p className="text-xs text-[var(--sea-ink-soft)] mb-4">
          {contactPhone}
        </p>
        <form onSubmit={handleSubmit}>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Type your message..."
            rows={4}
            className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface-strong)] px-4 py-3 text-sm text-[var(--sea-ink)] placeholder:text-[var(--sea-ink-soft)] focus:outline-none focus:ring-2 focus:ring-[var(--lagoon-deep)] resize-none"
          />
          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-[var(--sea-ink-soft)] hover:text-[var(--sea-ink)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={sending || !body.trim()}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--lagoon)] px-5 py-2 text-sm font-bold text-[var(--sea-ink)] disabled:opacity-50 hover:bg-[var(--lagoon-deep)] transition-colors"
            >
              <Send size={16} />
              Send
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
