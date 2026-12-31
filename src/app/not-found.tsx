import Link from "next/link";


export const metadata = {
  title: "Page Not Found - Joshua Malinao - Portfolio",
  description: "The page or item you were looking for does not exist on this portfolio.",
};


export default function NotFound() {
  return (
    <div className="min-h-screen bg-background theme-transition flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md bg-surface-muted border border-border-subtle rounded-lg p-8 text-center surface-transition">
        {/* Status code */}
        <p className="font-mono text-[13px] font-medium uppercase tracking-widest text-on-background-muted">
          Error 404
        </p>

        <div className="w-12 h-0.5 bg-accent mx-auto mt-4" />

        <h1 className="font-headline font-semibold text-heading text-primary mt-4">
          Page Not Found
        </h1>

        <p className="font-body text-body-sm text-on-background-muted mt-3">
          There is no page or item at this address. The link may be outdated, or the
          content may have been moved. Everything on this portfolio is on the homepage.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 mt-6 font-mono text-body-sm font-medium uppercase tracking-wider text-primary bg-accent-subtle border border-accent-border rounded-pill px-4 py-2 hover:border-accent transition-colors duration-200 surface-transition"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}
