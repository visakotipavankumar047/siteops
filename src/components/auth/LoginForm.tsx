"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("ops@siteops-demo.com");
  const [password, setPassword] = useState("••••••••••••");
  const [submitting, setSubmitting] = useState(false);

  const goToDashboard = () => {
    setSubmitting(true);
    router.push("/dashboard");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    goToDashboard();
  };

  return (
    <div>
      <h1 className="text-[clamp(2rem,3vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.03em] text-site-ink">
        Sign in to SiteOps
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-site-ink-muted">
        Preview mode is enabled. Sign in with the sample details or jump
        straight into the workspace.
      </p>

      <form onSubmit={handleSubmit} className="mt-9 space-y-5">
        <div>
          <label
            htmlFor="login-email"
            className="block text-xs font-medium text-site-ink mb-2"
          >
            Work email
          </label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            placeholder="name@company.com"
            className="w-full border border-site-rule bg-site-white px-4 py-3 text-sm text-site-ink placeholder:text-site-ink-muted/60 focus-visible:outline-2 focus-visible:outline-site-forest"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="login-password"
              className="block text-xs font-medium text-site-ink"
            >
              Password
            </label>
            <span className="text-xs text-site-ink-muted">Demo bypass active</span>
          </div>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            className="w-full border border-site-rule bg-site-white px-4 py-3 text-sm text-site-ink placeholder:text-site-ink-muted/60 focus-visible:outline-2 focus-visible:outline-site-forest"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 w-full inline-flex items-center justify-center gap-2 bg-site-forest px-5 py-3.5 text-sm font-medium text-site-ivory hover:bg-site-forest-deep transition-colors cursor-pointer disabled:opacity-70"
        >
          <span>{submitting ? "Opening dashboard..." : "Sign in"}</span>
          <ArrowRight className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={goToDashboard}
          className="w-full inline-flex items-center justify-center border border-site-rule bg-site-ivory-warm px-5 py-3 text-sm font-medium text-site-ink hover:border-site-forest hover:text-site-forest transition-colors cursor-pointer"
        >
          Continue directly to dashboard
        </button>
      </form>

      <p className="mt-8 text-sm text-site-ink-muted">
        New to SiteOps?{" "}
        <Link
          href="/signup"
          className="font-medium text-site-forest border-b border-site-forest/40 pb-0.5 hover:border-site-forest"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
