import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-navy-950 pt-24 text-center">
      <div className="container-x">
        <p className="font-display text-8xl font-semibold text-gold-400">404</p>
        <h1 className="mt-4 font-display text-3xl text-white sm:text-4xl">This page could not be found</h1>
        <p className="mx-auto mt-4 max-w-md text-white/70">The page may have moved. Let&apos;s get you back on track.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-gold-400 px-7 py-4 font-bold text-navy-950 transition hover:bg-gold-300">
          Back to home
        </Link>
      </div>
    </section>
  );
}
