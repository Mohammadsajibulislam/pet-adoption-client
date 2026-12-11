import Link from "next/link";
import { MdPets, MdArrowForward } from "react-icons/md";
import { FaHome, FaPaw, FaSearch } from "react-icons/fa";

export const metadata = {
  title: "Page not found",
};

export default function NotFoundPage() {
  return (
    <section className="relative overflow-hidden hero-mesh">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-30" />
      <div className="pointer-events-none absolute -left-24 top-16 h-64 w-64 animate-blob rounded-full bg-orange-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 animate-blob rounded-full bg-amber-200/50 blur-3xl [animation-delay:3s]" />

      <FaPaw
        className="pointer-events-none absolute left-[8%] top-[20%] hidden animate-float text-orange-300/60 md:block"
        size={26}
      />
      <FaPaw
        className="pointer-events-none absolute right-[10%] top-[30%] hidden animate-float-slow text-orange-200/70 lg:block"
        size={18}
      />

      <div className="relative mx-auto flex min-h-[80vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
        <span className="grid h-20 w-20 place-items-center rounded-3xl border border-white/70 bg-white/80 text-orange-400 shadow-lg shadow-orange-500/10 backdrop-blur">
          <MdPets size={40} />
        </span>

        <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.22em] text-orange-500">
          Error 404
        </p>

        <h1 className="mt-2 text-6xl font-extrabold leading-none tracking-tight text-gray-900 sm:text-7xl">
          4<span className="text-gradient">0</span>4
        </h1>

        <h2 className="mt-4 text-2xl font-extrabold text-gray-900 sm:text-3xl">
          This page ran away like a cat.
        </h2>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-gray-500">
          The page you are looking for does not exist, has been moved, or is out
          exploring. Let&apos;s get you back to the pets who are still waiting.
        </p>

        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/"
            className="shine inline-flex items-center justify-center gap-2 rounded-2xl bg-orange-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/30 transition hover:-translate-y-0.5 hover:bg-orange-600 active:translate-y-0"
          >
            <FaHome size={15} /> Back to home
          </Link>
          <Link
            href="/all-pets"
            className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white/80 px-6 py-3.5 text-sm font-bold text-gray-700 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-orange-300 hover:text-orange-600"
          >
            <FaSearch size={13} className="text-orange-500" /> Browse pets
            <MdArrowForward
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 text-[11px] font-medium text-gray-400">
          <span className="uppercase tracking-wider">Popular:</span>
          {[
            { href: "/all-pets", label: "All pets" },
            { href: "/#how-it-works", label: "How it works" },
            { href: "/#faq", label: "FAQs" },
            { href: "/dashboard", label: "Dashboard" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-orange-100 bg-white/70 px-3 py-1.5 text-orange-600 transition hover:bg-orange-50"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
