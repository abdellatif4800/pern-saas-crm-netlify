import { useState } from "react";
import { X } from "lucide-react";
import { useCreateDealStore } from "~/store/useCreateDealStore";
import { useFetcher } from "react-router";

export default function CreateDealModal() {
  const { isModalOpen, contactId, contactName, assignedToId, setModalOpen } =
    useCreateDealStore();
  const fetcher = useFetcher();
  const [title, setTitle] = useState("titl101");
  const [value, setValue] = useState("50000");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !value || !contactId) return;

    setLoading(true);
    fetcher.submit(
      {
        intent: "createDeal",
        contactId,
        title,
        assignedToId,
        value: value,
      },
      { method: "POST", encType: "application/json" },
    );

    setTimeout(() => {
      setLoading(false);
      setModalOpen(false);
      setTitle("");
      setValue("");
    }, 500);
  };

  if (!isModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-[var(--surface-strong)] rounded-3xl p-6 w-full max-w-md shadow-2xl animate-in fade-in zoom-in-95 duration-200 border border-[var(--line)]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-[var(--sea-ink)]">
              Create Deal
            </h2>
            <p className="text-sm text-[var(--sea-ink-soft)]">
              Converting {contactName} to a deal
            </p>
          </div>
          <button
            onClick={() => setModalOpen(false)}
            className="p-2 hover:bg-[var(--foam)] rounded-xl transition-colors"
          >
            <X size={20} className="text-[var(--sea-ink-soft)]" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[var(--sea-ink-soft)] uppercase tracking-wide mb-2">
              Deal Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Enterprise Deal Q1"
              className="w-full rounded-xl border border-[var(--line)] bg-[var(--foam)] px-4 py-2.5 text-sm text-[var(--sea-ink)] placeholder:text-[var(--sea-ink-soft)] focus:border-[var(--lagoon-deep)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[var(--sea-ink-soft)] uppercase tracking-wide mb-2">
              Deal Value ($)
            </label>
            <input
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="e.g., 50000"
              className="w-full rounded-xl border border-[var(--line)] bg-[var(--foam)] px-4 py-2.5 text-sm text-[var(--sea-ink)] placeholder:text-[var(--sea-ink-soft)] focus:border-[var(--lagoon-deep)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)]"
              required
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="flex-1 px-4 py-2.5 rounded-xl border border-[var(--line)] text-sm font-bold text-[var(--sea-ink)] hover:bg-[var(--foam)] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !title || !value}
              className="flex-1 px-4 py-2.5 rounded-xl bg-[var(--lagoon)] text-sm font-bold text-[var(--sea-ink)] hover:bg-[var(--lagoon-deep)] transition-colors disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create Deal"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
