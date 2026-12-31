import Image from "next/image";
import Link from "next/link";

const PRODUCT_LINKS = [
  { label: "Workspace Preview", href: "#platform" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Teams", href: "#teams" },
];

export function Footer() {
  return (
    <footer className="bg-site-ivory text-site-ink border-t border-site-rule">
      <div className="mx-auto max-w-360 px-6 py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 pb-14 border-b border-site-rule">
          <div className="lg:col-span-6">
            <Link href="/" aria-label="SiteOps home" className="inline-block">
              <Image
                src="/siteops-logo.png"
                alt="SiteOps"
                width={156}
                height={52}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-site-ink-muted">
              Construction marketplace operations platform connecting discovery,
              verification, matching and workforce coordination in one workspace.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-site-ink mb-4">
              Platform
            </h3>
            <ul className="space-y-3 text-sm text-site-ink-muted">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-site-forest transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-site-ink mb-4">
              Project
            </h3>
            <ul className="space-y-3 text-sm text-site-ink-muted">
              <li>
                <span>CoCrafter Frontend Challenge</span>
              </li>
              <li>
                <a
                  href="#top"
                  className="hover:text-site-forest transition-colors"
                >
                  Back to top
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-site-ink-muted">
          <p>© 2026 SiteOps. Conceptual marketing homepage.</p>
          <p>Designed &amp; engineered for performance and clarity.</p>
        </div>
      </div>
    </footer>
  );
}
