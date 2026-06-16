import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  UserPlus,
  ChevronDown,
  Phone,
  MessageSquare,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router";
import ContactModal from "~/components/ContactModal";
import CreateDealModal from "~/components/CreateDealModal";
import SoftphoneBar from "~/components/SoftphoneBar";
import SmsModal from "~/components/SmsModal";
import { useContactsStore } from "~/store/useContactsStore";
import { useCreateDealStore } from "~/store/useCreateDealStore";
import { useUserStore } from "~/store/useUserStore";
import type { Route } from "./+types/contacts";
import { useFetcher } from "react-router";

export async function loader({ request }: Route.LoaderArgs) {
  const cookieHeader = request.headers.get("cookie");

  const [contactsRes, employeesRes] = await Promise.all([
    fetch(`${import.meta.env.VITE_API_URL}/contacts`, {
      headers: {
        cookie: cookieHeader ?? "",
      },
    }),
    fetch(`${import.meta.env.VITE_API_URL}/employees`, {
      headers: {
        cookie: cookieHeader ?? "",
      },
    }),
  ]);

  const contacts = await contactsRes.json();
  const employees = await employeesRes.json();

  return { contacts, employees };
}

export async function action({ request }: Route.ActionArgs) {
  const cookieHeader = request.headers.get("cookie");
  const body = await request.json();

  switch (body.intent) {
    case "reassign": {
      const { contactId, assignedToId } = body;
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/contacts/${contactId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            cookie: cookieHeader ?? "",
          },
          body: JSON.stringify({ assignedToId: assignedToId ?? null }),
        },
      );
      return await res.json();
    }

    case "createDeal": {
      const { contactId, title, value } = body;
      const assignedToId = body.assignedToId || "";
      const res = await fetch(`${import.meta.env.VITE_API_URL}/deals`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          cookie: cookieHeader ?? "",
        },
        body: JSON.stringify({
          assignedToId,
          contactId,
          title,
          value,
        }),
      });
      return await res.json();
    }

    default:
      throw new Error(`Unknown intent: ${body.intent}`);
  }
}

export default function ContactsList() {
  const fetcher = useFetcher();
  const setModalOpen = useContactsStore((state) => state.setModalOpen);
  const setCreateDealModalOpen = useCreateDealStore(
    (state) => state.setModalOpen,
  );
  const userData = useUserStore((state) => state.userData);
  const userRole = userData?.role || "EMPLOYEE";
  const { contacts, employees } = useLoaderData<typeof loader>();

  const [activeCall, setActiveCall] = useState<{
    contactName: string;
    phone: string;
    callSid: string;
  } | null>(null);

  const [smsModal, setSmsModal] = useState<{
    open: boolean;
    phone: string;
    name: string;
  }>({ open: false, phone: "", name: "" });

  const [sendingSms, setSendingSms] = useState(false);

  const handleReassign = (contactId: string, newUserId: string) => {
    fetcher.submit(
      { intent: "reassign", contactId, assignedToId: newUserId || null },
      { method: "PATCH", encType: "application/json" },
    );
  };

  const handleConvertToDeal = (
    contactId: string,
    contactName: string,
    assignedToId: string,
  ) => {
    setCreateDealModalOpen(true, contactId, contactName, assignedToId);
  };

  const handleCall = async (contactPhone: string, contactName: string) => {
    if (!userData?.id) return;
    const agentPhone = userData.phone ?? "";
    if (!agentPhone) {
      alert("Please set your phone number in profile settings");
      return;
    }

    const res = await fetch(`${import.meta.env.VITE_API_URL}/voice/call`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        to: contactPhone,
        agentPhone,
        agentId: userData.id,
      }),
    });

    const data = await res.json();
    if (data.callSid) {
      setActiveCall({
        contactName,
        phone: contactPhone,
        callSid: data.callSid,
      });
    }
  };

  const handleHangUp = () => {
    setActiveCall(null);
  };

  const handleOpenSms = (phone: string, name: string) => {
    setSmsModal({ open: true, phone, name });
  };

  const handleSendSms = async (body: string) => {
    if (!userData?.id) return;
    setSendingSms(true);
    await fetch(`${import.meta.env.VITE_API_URL}/sms/send`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        to: smsModal.phone,
        body,
        agentId: userData.id,
      }),
    });
    setSendingSms(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <ContactModal />
      <CreateDealModal />
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="island-kicker mb-1">Pipeline Growth</p>
          <h1 className="display-title text-4xl font-bold tracking-tight text-[var(--sea-ink)]">
            Contacts Management
          </h1>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--lagoon)] px-6 py-2.5 text-sm font-bold text-[var(--sea-ink)] shadow-lg transition hover:bg-[var(--lagoon-deep)] hover:-translate-y-0.5"
        >
          <UserPlus size={18} />
          <span>Capture New Contact</span>
        </button>
      </header>

      {/* Toolbar */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1 group">
          <Search
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--sea-ink-soft)] group-focus-within:text-[var(--lagoon-deep)]"
          />
          <input
            type="text"
            placeholder="Search contacts by name, email, or company..."
            className="w-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-10 py-2.5 text-sm text-[var(--sea-ink)] placeholder:text-[var(--sea-ink-soft)] focus:bg-[var(--surface-strong)] focus:border-[var(--lagoon-deep)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)] transition-all shadow-sm"
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--sea-ink-soft)] hover:bg-[var(--foam)]">
            <Filter size={16} />
            Filter
          </button>
        </div>
      </section>

      {/* Table */}
      <section className="island-shell overflow-hidden rounded-[2rem]">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--line)] bg-white/30 text-xs font-bold uppercase tracking-wider text-[var(--sea-ink-soft)]">
                <th className="px-6 py-5">Contact</th>
                <th className="px-6 py-5">Phone</th>
                <th className="px-6 py-5">Source</th>
                <th className="px-6 py-5">Assigned To</th>
                <th className="px-6 py-5">Status</th>
                <th className="px-6 py-5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {contacts.map(
                (contact: {
                  id: string;
                  name: string;
                  email: string;
                  phone: string | null;
                  source: string;
                  status: string;
                  assignedTo: {
                    id: string;
                    name: string | null;
                    email: string;
                  };
                }) => (
                  <tr
                    key={contact.id}
                    className="text-sm transition-colors hover:bg-white/40"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-[var(--sand)] flex items-center justify-center text-[var(--palm)] font-bold text-xs shadow-inner">
                          {contact.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <p className="font-bold text-[var(--sea-ink)] transition-colors">
                            {contact.name}
                          </p>
                          <a
                            href={`mailto:${contact.email}`}
                            className="text-[10px] text-[var(--sea-ink-soft)] font-medium uppercase tracking-tight mt-0.5 hover:text-[var(--lagoon-deep)]"
                          >
                            {contact.email}
                          </a>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      {contact.phone ? (
                        <p className="text-xs font-medium text-[var(--sea-ink)]">
                          {contact.phone}
                        </p>
                      ) : (
                        <span className="text-xs text-[var(--sea-ink-soft)]">
                          -
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-[11px] font-bold text-[var(--sea-ink-soft)] bg-[var(--foam)] border border-[var(--line)] px-2 py-1 rounded-lg">
                        {contact.source}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      {userRole === "ADMIN" ? (
                        <div className="relative inline-block group">
                          <select
                            className="appearance-none bg-white/50 border border-[var(--line)] rounded-xl px-4 py-1.5 pr-8 text-xs font-bold text-[var(--sea-ink)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)] cursor-pointer"
                            defaultValue={contact.assignedTo?.id || ""}
                            onChange={(e) =>
                              handleReassign(contact.id, e.target.value)
                            }
                          >
                            <option value="">Unassigned</option>
                            {employees.map(
                              (emp: {
                                id: string;
                                name: string | null;
                                email: string;
                              }) => (
                                <option key={emp.id} value={emp.id}>
                                  {emp.name || emp.email}
                                </option>
                              ),
                            )}
                          </select>
                          <ChevronDown
                            size={12}
                            className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--sea-ink-soft)]"
                          />
                        </div>
                      ) : (
                        <span className="text-xs font-bold text-[var(--sea-ink)]">
                          {contact.assignedTo?.name || "Unassigned"}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-5">
                      <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide bg-amber-100 text-amber-700">
                        {contact.status}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        {contact.phone && (
                          <>
                            <button
                              onClick={() =>
                                handleCall(contact.phone!, contact.name)
                              }
                              className="text-emerald-600 hover:text-emerald-700 font-bold text-xs"
                              title="Call contact"
                            >
                              <Phone size={14} />
                            </button>
                            <button
                              onClick={() =>
                                handleOpenSms(contact.phone!, contact.name)
                              }
                              className="text-blue-600 hover:text-blue-700 font-bold text-xs"
                              title="Send SMS"
                            >
                              <MessageSquare size={14} />
                            </button>
                          </>
                        )}
                        <button
                          onClick={() =>
                            handleConvertToDeal(
                              contact.id,
                              contact.name,
                              contact.assignedTo.id,
                            )
                          }
                          className={`text-[var(--lagoon-deep)] hover:text-[var(--lagoon)] font-bold text-xs underline decoration-2 underline-offset-4 ${contact.status !== "LEADS" ? "opacity-30" : "opacity-100"}`}
                          disabled={contact.status !== "LEADS"}
                        >
                          Move to Deal
                        </button>
                      </div>
                    </td>
                  </tr>
                ),
              )}
            </tbody>
          </table>
        </div>
      </section>

      <SoftphoneBar activeCall={activeCall} onHangUp={handleHangUp} />
      <SmsModal
        open={smsModal.open}
        onClose={() => setSmsModal((s) => ({ ...s, open: false }))}
        contactPhone={smsModal.phone}
        contactName={smsModal.name}
        onSend={handleSendSms}
        sending={sendingSms}
      />
    </div>
  );
}
