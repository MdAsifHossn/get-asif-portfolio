"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import LogoMark from "@/components/portfolio/logo";

export default function AdminLoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError("");
    const data = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username: data.get("username"), password: data.get("password") }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) { setError(result.error || "Couldn't sign in. Try again."); setLoading(false); return; }
      router.replace("/admin"); router.refresh();
    } catch { setError("Couldn't reach the server. Try again."); setLoading(false); }
  }

  return <form onSubmit={submit} className="panel w-full max-w-sm p-6">
    <LogoMark className="h-11 w-11" />
    <h1 className="mt-4 text-xl font-bold">Portfolio admin</h1>
    <p className="mt-1 text-sm text-muted-foreground">Sign in to edit and publish your website.</p>
    <label className="mt-5 block text-sm font-medium">Username<input name="username" required autoComplete="username" autoCapitalize="none" autoCorrect="off" spellCheck={false} className="field mt-1.5" /></label>
    <label className="mt-3.5 block text-sm font-medium">Password<input name="password" required type="password" autoComplete="current-password" className="field mt-1.5" /></label>
    {error && <p role="alert" className="mt-3.5 text-sm font-medium text-destructive">{error}</p>}
    <button disabled={loading} className="btn btn-primary mt-5 h-11 w-full">{loading ? "Signing in…" : "Sign in"}</button>
  </form>;
}
