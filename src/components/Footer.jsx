import Link from "next/link";
import Image from "next/image";
import {
  MdPets,
  MdEmail,
  MdPhone,
  MdLocationOn,
  MdArrowForward,
} from "react-icons/md";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaHeart,
} from "react-icons/fa";

const footerLinks = {
  explore: [
    { href: "/all-pets", label: "Browse Pets" },
    { href: "/#how-it-works", label: "How It Works" },
    { href: "/#success-stories", label: "Success Stories" },
    { href: "/#pet-care", label: "Pet Care Tips" },
    { href: "/#faq", label: "FAQs" },
  ],
  account: [
    { href: "/login", label: "Login" },
    { href: "/signup", label: "Create Account" },
    { href: "/my-requests", label: "My Requests" },
    { href: "/dashboard", label: "Dashboard" },
    { href: "/dashboard/add-pet", label: "Add a Pet" },
  ],
};

const socials = [
  { href: "https://facebook.com", label: "Facebook", icon: FaFacebook },
  { href: "https://instagram.com", label: "Instagram", icon: FaInstagram },
  { href: "https://twitter.com", label: "Twitter", icon: FaTwitter },
  { href: "https://youtube.com", label: "YouTube", icon: FaYoutube },
];

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-orange-100 bg-gray-950 text-gray-400">
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* CTA strip */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-7 md:flex-row md:items-center md:p-9">
          <div>
            <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.22em] text-orange-400">
              Ready to meet your match?
            </p>
            <h2 className="text-2xl font-extrabold text-white md:text-3xl">
              There is a seat on the couch waiting for them.
            </h2>
          </div>
          <Link
            href="/all-pets"
            className="shine inline-flex shrink-0 items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 hover:bg-orange-600"
          >
            Browse Pets <MdArrowForward size={17} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Link href="/" className="mb-4 inline-flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-2xl bg-orange-500/15 ring-1 ring-orange-500/30">
                <Image
                  src="/pawnest-logo-icon.png"
                  alt="PawNest"
                  width={32}
                  height={32}
                />
              </span>
              <span className="text-xl font-extrabold text-white">
                Paw<span className="text-orange-400">Nest</span>
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed">
              We connect loving people with pets who need a forever home. Browse
              verified listings, send an adoption request and track every step —
              all in one place.
            </p>

            <div className="mt-6 flex gap-2.5">
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-xl bg-white/5 text-gray-400 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-orange-500 hover:text-white"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-sm font-bold text-white">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition hover:text-orange-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-sm font-bold text-white">Account</h3>
            <ul className="space-y-2.5 text-sm">
              {footerLinks.account.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition hover:text-orange-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-sm font-bold text-white">Get in touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <MdPhone className="shrink-0 text-orange-400" size={16} />
                +880 1234-567890
              </li>
              <li className="flex items-center gap-2.5">
                <MdEmail className="shrink-0 text-orange-400" size={16} />
                <a
                  href="mailto:mohammadsajibulislam2024@gmail.com"
                  className="transition hover:text-orange-400"
                >
                  mohammadsajibulislam2024@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MdLocationOn className="shrink-0 text-orange-400" size={16} />
                Chittagong, Bangladesh
              </li>
            </ul>

            <Link
              href="/#newsletter"
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl border border-orange-500/30 bg-orange-500/10 px-3.5 py-2 text-xs font-bold text-orange-300 transition hover:bg-orange-500/20"
            >
              <MdPets size={14} /> Join the newsletter
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} PawNest. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="transition hover:text-orange-400">
              Privacy Policy
            </a>
            <a href="#" className="transition hover:text-orange-400">
              Terms of Service
            </a>
            <span className="inline-flex items-center gap-1 text-gray-500">
              Made with <FaHeart size={10} className="text-orange-500" /> for
              pets
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
