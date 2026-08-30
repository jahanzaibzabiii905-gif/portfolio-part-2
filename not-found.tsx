import Link from "next/link";

export default function NotFound() {
  return (
    <div className="section-shell flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <span className="font-mono text-sm text-teal">404</span>
      <h1 className="mt-3 text-3xl font-semibold text-mist">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-3 max-w-sm text-mist-dim">
        The link might be broken, or the page may have moved.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-stack-gradient px-6 py-3 font-body text-sm font-medium text-ink"
      >
        Back home
      </Link>
    </div>
  );
}
