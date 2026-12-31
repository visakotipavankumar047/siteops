import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { HELP_ARTICLES } from "@/data/help";

async function ArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = HELP_ARTICLES.findIndex((a) => a.slug === slug);
  if (idx === -1) notFound();

  const article = HELP_ARTICLES[idx];
  const prev = idx > 0 ? HELP_ARTICLES[idx - 1] : null;
  const next = idx < HELP_ARTICLES.length - 1 ? HELP_ARTICLES[idx + 1] : null;
  const related = HELP_ARTICLES.filter(
    (a) => a.category === article.category && a.slug !== article.slug
  ).slice(0, 3);

  return (
    <article className="p-5 sm:p-6 lg:p-10 max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center gap-2 text-xs text-site-ink-muted">
        <Link href="/dashboard/help" className="hover:text-site-forest">
          Help Center
        </Link>
        <span>/</span>
        <span>{article.category}</span>
        <span>/</span>
        <span className="text-site-ink">{article.title}</span>
      </div>

      <header className="border-b border-site-rule pb-5">
        <p className="font-mono text-xs text-site-forest mb-2">
          {article.category} · {article.readTime} read · Updated {article.updatedAt}
        </p>
        <h1 className="text-3xl font-medium tracking-tight text-site-ink">
          {article.title}
        </h1>
        <p className="mt-2 text-sm text-site-ink-muted">{article.description}</p>
      </header>

      <div className="space-y-4 text-sm leading-relaxed text-site-ink">
        {article.body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <div className="border border-site-rule bg-site-white p-5 space-y-3">
        <h2 className="text-sm font-semibold text-site-ink">Step-by-step</h2>
        <ol className="list-decimal list-inside space-y-2 text-sm text-site-ink-muted">
          {article.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </div>

      {article.routeHref && (
        <Link
          href={article.routeHref}
          className="inline-flex items-center gap-1.5 bg-site-forest px-4 py-2.5 text-xs font-medium text-site-ivory hover:bg-site-forest-deep"
        >
          <span>{article.routeLabel ?? "Open page"}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}

      {related.length > 0 && (
        <section className="border-t border-site-rule pt-6 space-y-3">
          <h2 className="text-sm font-semibold text-site-ink">Related articles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/dashboard/help/${rel.slug}`}
                className="border border-site-rule bg-site-white p-3.5 hover:border-site-forest transition-colors"
              >
                <p className="text-xs font-semibold text-site-ink">{rel.title}</p>
                <p className="mt-1 text-[11px] text-site-ink-muted line-clamp-2">
                  {rel.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <nav className="border-t border-site-rule pt-6 flex items-center justify-between gap-4 text-xs">
        {prev ? (
          <Link
            href={`/dashboard/help/${prev.slug}`}
            className="inline-flex items-center gap-1.5 text-site-ink-muted hover:text-site-forest"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/dashboard/help/${next.slug}`}
            className="inline-flex items-center gap-1.5 text-site-ink-muted hover:text-site-forest"
          >
            <span>{next.title}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </nav>
    </article>
  );
}

export default function HelpArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="p-8 max-w-4xl mx-auto">
          <div className="h-64 border border-site-rule bg-site-white animate-pulse" />
        </div>
      }
    >
      <ArticleContent params={params} />
    </Suspense>
  );
}
