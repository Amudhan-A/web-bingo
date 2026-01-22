


"use client"

import { useState } from "react"
import { supabase } from "@/lib/suppabaseClient"

export default function Login() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  async function handleLogin() {
    setLoading(true)
    setMessage("")

    const { error } = await supabase.auth.signInWithOtp({
      email,
    })

    if (error) {
      setMessage(error.message)
    } else {
      setMessage("Check your email for the login link.")
    }

    setLoading(false)
  }

  return (
    <div className="mb-6 max-w-sm rounded-lg border border-neutral-800 bg-neutral-900 p-4">
      <h2 className="text-lg font-semibold text-neutral-100">
        Login
      </h2>

      <input
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="mt-3 w-full rounded-md border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 outline-none focus:border-neutral-500"
      />

      <button
        onClick={handleLogin}
        disabled={loading || !email}
        className="mt-3 w-full rounded-md border border-neutral-700 py-2 text-sm transition hover:bg-neutral-800 disabled:opacity-50"
      >
        {loading ? "Sending..." : "Send login link"}
      </button>

      {message && (
        <p className="mt-3 text-sm text-neutral-400">
          {message}
        </p>
      )}
    </div>
  )
}