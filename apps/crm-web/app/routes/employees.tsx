import { UserPlus, Shield, MoreVertical } from "lucide-react";
import CreateEmployeeModal from "~/components/CreateEmployeeModal";
import { useEmployeeStore } from "~/store/useEmployeeStore";
import type { Route } from "./+types/employees";

export async function loader({ request }: Route.LoaderArgs) {
  const cookieHeader = request.headers.get("cookie");

  const res = await fetch("http://localhost:8000/api/employees", {
    headers: {
      cookie: cookieHeader ?? "",
    },
  });

  const employees = await res.json();
  return { employees };
}

export default function Employees() {
  const setModalOpen = useEmployeeStore((state) => state.setModalOpen);
  const { employees } = Route.useLoaderData();

  return (
    <>
      <CreateEmployeeModal />

      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="island-kicker mb-1">Organization</p>
            <h1 className="display-title text-4xl font-bold tracking-tight text-[var(--sea-ink)]">
              Employees
            </h1>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--palm)] px-6 py-2.5 text-sm font-bold text-[var(--bg-base)] shadow-lg transition hover:opacity-90 hover:-translate-y-0.5"
          >
            <UserPlus size={18} />
            <span>New Employee</span>
          </button>
        </header>

        <section className="island-shell overflow-hidden rounded-[2rem]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--line)] bg-[var(--surface)] text-xs font-bold uppercase tracking-wider text-[var(--sea-ink-soft)]">
                  <th className="px-6 py-5">Employee</th>
                  <th className="px-6 py-5">System Role</th>
                  <th className="px-6 py-5">Status</th>
                  <th className="px-6 py-5">Last Active</th>
                  <th className="px-6 py-5">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {employees.map(
                  (employee: {
                    id: string;
                    name: string | null;
                    email: string;
                    role: string;
                    emailVerified: boolean;
                  }) => (
                    <tr
                      key={employee.id}
                      className="text-sm transition-colors hover:bg-[var(--foam)]"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-[var(--sand)] flex items-center justify-center text-[var(--palm)] font-bold text-xs shadow-inner">
                            {employee.name
                              ?.split(" ")
                              .map((n) => n[0])
                              .join("") || employee.email[0].toUpperCase()}
                          </div>
                          <div>
                            <p className="font-bold text-[var(--sea-ink)]">
                              {employee.name || "No Name"}
                            </p>
                            <p className="text-[10px] text-[var(--sea-ink-soft)] font-medium mt-0.5">
                              {employee.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                          <Shield
                            size={14}
                            className={
                              employee.role === "ADMIN"
                                ? "text-[var(--palm)]"
                                : "text-[var(--sea-ink-soft)]"
                            }
                          />
                          <span
                            className={`text-xs font-bold ${employee.role === "ADMIN" ? "text-[var(--palm)]" : "text-[var(--sea-ink)]"}`}
                          >
                            {employee.role}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
                            employee.emailVerified
                              ? "bg-emerald-500/20 text-emerald-400"
                              : "bg-slate-500/20 text-slate-400"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              employee.emailVerified
                                ? "bg-emerald-500"
                                : "bg-slate-500"
                            }`}
                          />
                          {employee.emailVerified ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-[var(--sea-ink-soft)] font-medium text-xs">
                        {new Date().toLocaleDateString()}
                      </td>
                      <td className="px-6 py-5">
                        <button className="text-[var(--sea-ink-soft)] hover:text-[var(--sea-ink)]">
                          <MoreVertical size={18} />
                        </button>
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}
