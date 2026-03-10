import { createFileRoute } from '@tanstack/react-router'
import { User, Lock, Bell, Eye } from 'lucide-react'
import Header from '../../../components/Header'
import Sidebar from '../../../components/Sidebar'

export const Route = createFileRoute('/_auth/profile/')({
  component: UserProfile,
})

function UserProfile() {
  return (
    <div className="flex h-screen w-screen p-4 gap-4 bg-[var(--bg-base)] overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col gap-4 overflow-hidden">
        <Header />
        <main className="flex-1 island-shell rounded-[2.5rem] overflow-y-auto p-8 lg:p-12 relative flex flex-col">
          <div className="mx-auto w-full max-w-4xl flex-1">
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <header>
                <p className="island-kicker mb-1">Account Settings</p>
                <h1 className="display-title text-4xl font-bold tracking-tight text-[var(--sea-ink)]">
                  Personal Profile
                </h1>
              </header>

              <div className="grid gap-8">
                {/* Personal Info */}
                <section className="island-shell rounded-[2rem] p-8 sm:p-12 space-y-8">
                  <div className="flex items-center gap-6 pb-8 border-b border-[var(--line)]">
                    <div className="h-24 w-24 rounded-full bg-[var(--sand)] flex items-center justify-center text-[var(--palm)] border-4 border-white shadow-xl relative group">
                      <span className="text-3xl font-bold">SJ</span>
                      <button className="absolute inset-0 rounded-full bg-black/40 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-[10px] font-bold uppercase tracking-widest">
                        Change
                      </button>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[var(--sea-ink)]">Sarah Jenkins</h3>
                      <p className="text-sm text-[var(--sea-ink-soft)] font-medium">Sales Executive • Acme Corp</p>
                      <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[var(--foam)] border border-[var(--line)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--sea-ink-soft)] uppercase tracking-wider">
                        Joined Oct 2025
                      </span>
                    </div>
                  </div>

                  <form className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label className="text-sm font-bold text-[var(--sea-ink)]">Full Name</label>
                        <input
                          type="text"
                          className="w-full rounded-xl border border-[var(--line)] bg-white/50 px-4 py-3 text-sm focus:border-[var(--lagoon-deep)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)]"
                          defaultValue="Sarah Jenkins"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-sm font-bold text-[var(--sea-ink)]">Email Address</label>
                        <input
                          type="email"
                          className="w-full rounded-xl border border-[var(--line)] bg-white/50 px-4 py-3 text-sm focus:border-[var(--lagoon-deep)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)]"
                          defaultValue="sarah.j@acmecorp.com"
                        />
                      </div>
                    </div>

                    <div className="pt-4 flex justify-end">
                      <button type="button" className="rounded-full bg-[var(--lagoon)] px-8 py-3 text-sm font-bold text-[var(--sea-ink)] shadow-lg transition hover:bg-[var(--lagoon-deep)] hover:-translate-y-0.5">
                        Update Profile
                      </button>
                    </div>
                  </form>
                </section>

                {/* Security */}
                <section className="island-shell rounded-[2rem] p-8 sm:p-12">
                  <h3 className="text-xl font-bold text-[var(--sea-ink)] mb-8 flex items-center gap-2">
                    <Lock size={20} className="text-amber-500" />
                    Security & Password
                  </h3>
                  <div className="space-y-4">
                    <button className="w-full flex items-center justify-between rounded-2xl border border-[var(--line)] bg-white/40 p-4 transition hover:border-[var(--lagoon)]">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                          <Lock size={18} />
                        </div>
                        <div className="text-left">
                          <p className="text-sm font-bold text-[var(--sea-ink)]">Change Password</p>
                          <p className="text-[10px] text-[var(--sea-ink-soft)] font-medium">Update your account password regularly.</p>
                        </div>
                      </div>
                      <Eye size={18} className="text-[var(--sea-ink-soft)]" />
                    </button>
                    <button className="w-full flex items-center justify-between rounded-2xl border border-[var(--line)] bg-white/40 p-4 transition hover:border-[var(--lagoon)]">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                          <Shield size={18} />
                        </div>
                        <div className="text-left">
                          <p className="text-sm font-bold text-[var(--sea-ink)]">Two-Factor Authentication</p>
                          <p className="text-[10px] text-[var(--sea-ink-soft)] font-medium">Currently Enabled • SMS verification.</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-0.5 rounded">Active</span>
                    </button>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

function Shield({ size, className }: { size: number, className: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    </svg>
  )
}
