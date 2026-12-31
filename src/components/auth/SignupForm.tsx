"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

export function SignupForm() {
  const router = useRouter();
  const [name, setName] = useState("Elena Hartman");
  const [company, setCompany] = useState("Hartman Construction Group");
  const [email, setEmail] = useState("elena@hartman-demo.com");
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
        Create your workspace
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-site-ink-muted">
        No account verification needed in this preview. Create a sample profile
        or enter the dashboard directly.
      </p>

      <form onSubmit={handleSubmit} className="mt-9 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="signup-name"
              className="block text-xs font-medium text-site-ink mb-2"
            >
              Full name
            </label>
            <input
              id="signup-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              className="w-full border border-site-rule bg-site-white px-4 py-3 text-sm text-site-ink focus-visible:outline-2 focus-visible:outline-site-forest"
            />
          </div>
          <div>
            <label
              htmlFor="signup-company"
              className="block text-xs font-medium text-site-ink mb-2"
            >
              Company
            </label>
            <input
              id="signup-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              autoComplete="organization"
              className="w-full border border-site-rule bg-site-white px-4 py-3 text-sm text-site-ink focus-visible:outline-2 focus-visible:outline-site-forest"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="signup-email"
            className="block text-xs font-medium text-site-ink mb-2"
          >
            Work email
          </label>
          <input
            id="signup-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            className="w-full border border-site-rule bg-site-white px-4 py-3 text-sm text-site-ink focus-visible:outline-2 focus-visible:outline-site-forest"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 w-full inline-flex items-center justify-center gap-2 bg-site-forest px-5 py-3.5 text-sm font-medium text-site-ivory hover:bg-site-forest-deep transition-colors cursor-pointer disabled:opacity-70"
        >
          <span>{submitting ? "Opening dashboard..." : "Create account"}</span>
          <ArrowRight className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={goToDashboard}
          className="w-full inline-flex items-center justify-center border border-site-rule bg-site-ivory-warm px-5 py-3 text-sm font-medium text-site-ink hover:border-site-forest hover:text-site-forest transition-colors cursor-pointer"
        >
          Skip and open dashboard
        </button>
      </form>

      <p className="mt-8 text-sm text-site-ink-muted">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-site-forest border-b border-site-forest/40 pb-0.5 hover:border-site-forest"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
