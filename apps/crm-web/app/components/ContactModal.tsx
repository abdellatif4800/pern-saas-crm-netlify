import { useState } from "react";
import { X } from "lucide-react";
import { useContactsStore } from "~/store/useContactsStore";

export default function ContactModal() {
  const isModalOpen = useContactsStore((state) => state.isModalOpen);
  const setModalOpen = useContactsStore((state) => state.setModalOpen);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [source, setSource] = useState("Website");

  if (!isModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-[var(--surface-strong)] rounded-3xl p-6 w-full max-w-md shadow-2xl animate-in fade-in zoom-in-95 duration-200 border border-[var(--line)]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-[var(--sea-ink)]">
              New Contact
            </h2>
            <p className="text-sm text-[var(--sea-ink-soft)]">
              Add a new contact to your pipeline
            </p>
          </div>
          <button
            onClick={() => setModalOpen(false)}
            className="p-2 hover:bg-[var(--foam)] rounded-xl transition-colors"
          >
            <X size={20} className="text-[var(--sea-ink-soft)]" />
          </button>
        </div>

        <form className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[var(--sea-ink-soft)] uppercase tracking-wide mb-2">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="w-full rounded-xl border border-[var(--line)] bg-[var(--foam)] px-4 py-2.5 text-sm text-[var(--sea-ink)] placeholder:text-[var(--sea-ink-soft)] focus:border-[var(--lagoon-deep)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[var(--sea-ink-soft)] uppercase tracking-wide mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="john@example.com"
              className="w-full rounded-xl border border-[var(--line)] bg-[var(--foam)] px-4 py-2.5 text-sm text-[var(--sea-ink)] placeholder:text-[var(--sea-ink-soft)] focus:border-[var(--lagoon-deep)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[var(--sea-ink-soft)] uppercase tracking-wide mb-2">
              Phone
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 234 567 8900"
              className="w-full rounded-xl border border-[var(--line)] bg-[var(--foam)] px-4 py-2.5 text-sm text-[var(--sea-ink)] placeholder:text-[var(--sea-ink-soft)] focus:border-[var(--lagoon-deep)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[var(--sea-ink-soft)] uppercase tracking-wide mb-2">
              Source
            </label>
            <select
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="w-full rounded-xl border border-[var(--line)] bg-[var(--foam)] px-4 py-2.5 text-sm text-[var(--sea-ink)] focus:border-[var(--lagoon-deep)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)]"
            >
              <option value="Website">Website</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="Referral">Referral</option>
              <option value="Cold Call">Cold Call</option>
              <option value="Other">Other</option>
            </select>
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
              className="flex-1 px-4 py-2.5 rounded-xl bg-[var(--lagoon)] text-sm font-bold text-[var(--sea-ink)] hover:bg-[var(--lagoon-deep)] transition-colors"
            >
              Create Contact
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
