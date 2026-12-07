import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <p className="font-mono text-sm font-semibold text-[var(--brand)]">404 · Page Not Found</p>
      <h1 className="fluid-h1 mt-2 font-extrabold text-[var(--text)]">
        We couldn&apos;t find that tool or preset
      </h1>
      <p className="mt-3 text-base text-[var(--text-muted)]">
        Explore our 45+ free browser-based image compressors, converters, and resizers instead.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-xl bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-fg)] hover:bg-[var(--brand-hover)]"
        >
          Back to Home
        </Link>
        <Link
          href="/tools"
          className="inline-flex min-h-11 items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] hover:border-[var(--brand)]"
        >
          Browse All Tools
        </Link>
      </div>
    </div>
  );
}
