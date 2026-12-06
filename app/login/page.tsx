"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import logo from "@/public/relink-Wordmark-2.png";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    await authClient.signIn.email(
      {
        email,
        password,
        callbackURL: "/admin",
      },
      {
        onSuccess: () => {
          router.push("/admin");
        },
        onError: (ctx) => {
          setLoading(false);
          setError(ctx.error.message);
        },
      },
    );
  };

  const field =
    "w-full bg-transparent border-0 border-b border-white/20 px-0 py-3 font-relink-neue text-base text-white placeholder:text-white/25 focus:outline-none focus:border-relink-amber transition-colors";
  const label =
    "block font-relink-neue text-[10px] uppercase tracking-[0.2em] text-white/50";

  return (
    <main className="min-h-screen bg-relink-bg text-white">
      {/* Form panel */}
      <section className="relative flex min-h-screen items-center justify-center px-6 py-16 sm:px-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_380px_at_50%_0%,rgba(255,255,255,0.05),transparent_60%)]" />

        <div className="relative w-full max-w-sm">
          <Image src={logo} alt="Relink Agency" className="mb-12 w-28" />
          <h1 className="font-relink-headline text-3xl font-light leading-none">
            Welcome back
          </h1>

          {error && (
            <div
              role="alert"
              className="mt-8 border-l-2 border-red-400 bg-red-500/10 px-4 py-3 font-relink-neue text-sm text-red-300"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-10 space-y-8">
            <div className="space-y-1">
              <label htmlFor="email" className={label}>
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={field}
                placeholder="you@relinkagency.com"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="password" className={label}>
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={field}
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center bg-relink-amber px-6 py-4 font-relink-neue text-xs font-bold uppercase tracking-[0.2em] text-relink-bg transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Signing in" : "Sign in"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
