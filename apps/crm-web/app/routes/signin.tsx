//signin.tsx

import { Form, redirect } from "react-router"
import { useEffect, useState } from "react"
import type { Route } from "./+types/signin";

export async function clientAction({
  request,
}: Route.ActionArgs) {
  const formData = await request.formData();

  const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/sign-in/email`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: formData.get('email') as string,
      password: formData.get('password') as string
    }
    ),
    credentials: 'include',
  })

  const data = await response.json()

  if (!response.ok) {
    return { error: data.message ?? 'Invalid credentials' }
  }
  return redirect('/')
}

export default function SignIn({
  actionData,
}: Route.ComponentProps) {
  const [email, setEmail] = useState("admin101@doe.com")
  const [password, setPassword] = useState("passworda")


  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg-base)] px-4">
      <div className="island-shell w-full max-w-md rounded-[2rem] p-8 sm:p-12">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-[linear-gradient(90deg,#56c6be,#7ed3bf)] flex items-center justify-center text-white font-bold text-xl">
            LOGO
          </div>
          <h1 className="display-title text-2xl font-bold tracking-tight text-[var(--sea-ink)]">
            SaaS CRM
          </h1>
          <p className="text-sm text-[var(--sea-ink-soft)] mt-2">
            Sign in to your workspace
          </p>
        </div>

        <Form method="post" className="space-y-6">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-[var(--sea-ink)] mb-1.5"
            >
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@acmecorp.com"
              className="block w-full rounded-xl border border-[var(--line)] bg-white/50 px-4 py-3 text-sm focus:border-[var(--lagoon-deep)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)] transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-[var(--sea-ink)] mb-1.5"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              placeholder="••••••••"
              className="block w-full rounded-xl border border-[var(--line)] bg-white/50 px-4 py-3 text-sm focus:border-[var(--lagoon-deep)] focus:outline-none focus:ring-1 focus:ring-[var(--lagoon-deep)] transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-[var(--lagoon-deep)] py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[var(--lagoon)] hover:-translate-y-0.5 active:translate-y-0"
          >
            Enter Workspace
          </button>
        </Form>

        <div className="mt-8 text-center text-[10px] text-[var(--sea-ink-soft)] uppercase tracking-widest font-bold">
          <p>Powered by SaaS CRM Platform</p>
        </div>
      </div>
    </div>
  )
}
