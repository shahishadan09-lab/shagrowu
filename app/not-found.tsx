import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-xs tracking-widest text-accent">404</p>
      <h1 className="mt-4 font-display text-2xl text-fg-primary">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-3 max-w-sm text-sm text-fg-secondary">
        Check the link, or find your way from the homepage.
      </p>
      <Link
        href="/"
        className="mt-8 font-mono text-xs tracking-widest text-accent hover:underline"
      >
        BACK TO HOME →
      </Link>
    </div>
  );
}
