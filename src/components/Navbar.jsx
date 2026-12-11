"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import {
  MdLogout,
  MdDashboard,
  MdPets,
  MdMenu,
  MdClose,
  MdArrowForward,
} from "react-icons/md";
import { FaChevronDown, FaListAlt, FaPlusCircle } from "react-icons/fa";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/all-pets", label: "All Pets" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/my-requests", label: "My Requests" },
  { href: "/dashboard/add-pet", label: "Add Pet" },
];

const Navbar = () => {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const router = useRouter();
  const pathname = usePathname();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setDropdownOpen(false);
  };

  const handleSignOut = async () => {
    await authClient.signOut();
    toast.success("Logged out successfully!");
    setDropdownOpen(false);
    router.push("/");
  };

  const isActive = (href) => {
    if (href.startsWith("/#")) return false;
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-gray-900 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-[11px] font-medium tracking-wide sm:text-xs">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
          </span>
          <span className="text-gray-300">
            Every adoption changes two lives — theirs and yours.
          </span>
          <Link
            href="/all-pets"
            className="hidden items-center gap-1 font-semibold text-orange-300 transition hover:text-orange-200 sm:inline-flex"
          >
            Start adopting <MdArrowForward size={13} />
          </Link>
        </div>
      </div>

      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-orange-100/80 bg-white/90 shadow-[0_10px_30px_-24px_rgba(15,23,42,0.45)] backdrop-blur-xl"
            : "border-b border-transparent bg-white/75 backdrop-blur-md"
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
            scrolled ? "py-2.5" : "py-3.5"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-2xl bg-orange-50 ring-1 ring-orange-100 transition group-hover:rotate-6 group-hover:bg-orange-100">
              <Image
                src="/pawnest-logo-icon.png"
                alt="PawNest logo"
                width={34}
                height={34}
                className="object-contain"
              />
            </span>
            <span className="text-xl font-extrabold tracking-tight">
              <span className="text-gray-800">Paw</span>
              <span className="text-orange-500">Nest</span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                    isActive(link.href)
                      ? "text-orange-500"
                      : "text-gray-600 hover:bg-orange-50 hover:text-orange-500"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-orange-500 transition-transform duration-300 ${
                      isActive(link.href) ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-2 sm:gap-3">
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setDropdownOpen((v) => !v)}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="menu"
                  className="flex items-center gap-2 rounded-full border border-orange-100 bg-white py-1 pl-1 pr-2.5 shadow-sm transition hover:border-orange-200 hover:shadow"
                >
                  {user.image ? (
                    <Image
                      src={user.image}
                      alt={user.name || "Profile"}
                      width={32}
                      height={32}
                      referrerPolicy="no-referrer"
                      className="h-8 w-8 rounded-full object-cover ring-2 ring-orange-100"
                    />
                  ) : (
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-orange-100 text-sm font-extrabold text-orange-600">
                      {user.name?.charAt(0).toUpperCase() || "U"}
                    </span>
                  )}
                  <span className="hidden max-w-[90px] truncate text-sm font-semibold text-gray-700 md:block">
                    {user.name?.split(" ")[0]}
                  </span>
                  <FaChevronDown
                    size={10}
                    className={`text-gray-400 transition-transform duration-300 ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {dropdownOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 top-12 w-60 animate-pop rounded-2xl border border-orange-100 bg-white p-2 shadow-xl shadow-gray-900/10"
                  >
                    <div className="rounded-xl bg-orange-50/70 px-3 py-2.5">
                      <p className="truncate text-sm font-bold text-gray-800">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-gray-400">
                        {user.email}
                      </p>
                    </div>

                    <div className="mt-1 space-y-0.5">
                      <Link
                        href="/dashboard"
                        onClick={closeMenus}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-orange-50 hover:text-orange-600"
                      >
                        <MdDashboard size={17} /> Dashboard
                      </Link>
                      <Link
                        href="/dashboard/my-listings"
                        onClick={closeMenus}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-orange-50 hover:text-orange-600"
                      >
                        <FaListAlt size={15} /> My Listings
                      </Link>
                      <Link
                        href="/my-requests"
                        onClick={closeMenus}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-orange-50 hover:text-orange-600"
                      >
                        <MdPets size={17} /> My Requests
                      </Link>
                      <Link
                        href="/dashboard/add-pet"
                        onClick={closeMenus}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-orange-50 hover:text-orange-600"
                      >
                        <FaPlusCircle size={15} /> Add a Pet
                      </Link>
                    </div>

                    <div className="mt-1 border-t border-gray-100 pt-1">
                      <button
                        onClick={handleSignOut}
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-50"
                      >
                        <MdLogout size={17} /> Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hidden rounded-xl px-3.5 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 hover:text-gray-900 sm:inline-flex"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="shine hidden items-center gap-1.5 rounded-xl bg-orange-500 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 hover:bg-orange-600 active:translate-y-0 sm:inline-flex"
                >
                  Get Started <MdArrowForward size={15} />
                </Link>
              </>
            )}

            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-xl border border-orange-100 bg-white text-gray-600 transition hover:bg-orange-50 hover:text-orange-500 lg:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <MdClose size={22} /> : <MdMenu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="animate-fade-up border-t border-orange-100 bg-white px-4 pb-5 pt-3 lg:hidden">
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenus}
                    className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                      isActive(link.href)
                        ? "bg-orange-50 text-orange-500"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {link.label}
                    <MdArrowForward size={15} className="text-gray-300" />
                  </Link>
                </li>
              ))}
            </ul>

            {!user && (
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-gray-100 pt-3">
                <Link
                  href="/login"
                  onClick={closeMenus}
                  className="rounded-xl border border-gray-200 py-2.5 text-center text-sm font-semibold text-gray-700"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  onClick={closeMenus}
                  className="rounded-xl bg-orange-500 py-2.5 text-center text-sm font-bold text-white shadow-md shadow-orange-500/20"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {user && (
              <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-orange-50 px-3 py-2.5">
                <div className="flex min-w-0 items-center gap-2">
                  {user.image ? (
                    <Image
                      src={user.image}
                      alt=""
                      width={32}
                      height={32}
                      referrerPolicy="no-referrer"
                      className="h-8 w-8 rounded-full object-cover"
                    />
                  ) : (
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-orange-200 text-xs font-extrabold text-orange-700">
                      {user.name?.charAt(0).toUpperCase()}
                    </span>
                  )}
                  <span className="truncate text-sm font-semibold text-gray-700">
                    {user.name}
                  </span>
                </div>
                <button
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1 text-xs font-bold text-red-500"
                >
                  <MdLogout size={15} /> Logout
                </button>
              </div>
            )}
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
