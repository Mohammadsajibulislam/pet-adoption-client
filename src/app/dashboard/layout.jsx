"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import {
  MdDashboard,
  MdPets,
  MdPlaylistAdd,
  MdFormatListBulleted,
  MdLogout,
  MdArrowBack,
} from "react-icons/md";
import { FaPaw } from "react-icons/fa";
import toast from "react-hot-toast";

const sidebarLinks = [
  { href: "/dashboard", label: "Dashboard", icon: <MdDashboard size={19} /> },
  {
    href: "/dashboard/my-listings",
    label: "My Listings",
    icon: <MdFormatListBulleted size={19} />,
  },
  {
    href: "/dashboard/add-pet",
    label: "Add Pet",
    icon: <MdPlaylistAdd size={19} />,
  },
  { href: "/my-requests", label: "My Requests", icon: <MdPets size={19} /> },
];

const DashboardLayout = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const handleSignOut = async () => {
    await authClient.signOut();
    toast.success("Logged out!");
    router.push("/login");
  };

  const isActive = (href) => pathname === href;

  return (
    <div className="min-h-screen bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 md:py-8 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row">
          {/* Sidebar */}
          <aside className="md:w-64 md:shrink-0">
            <div className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm md:sticky md:top-24">
              {/* User */}
              <div className="relative overflow-hidden bg-gradient-to-br from-orange-500 to-orange-600 p-5">
                <FaPaw className="pointer-events-none absolute -right-3 -top-3 text-4xl text-white/10" />
                <div className="relative flex items-center gap-3">
                  {user?.image ? (
                    <Image
                      src={user.image}
                      alt={user.name || "Profile"}
                      width={48}
                      height={48}
                      referrerPolicy="no-referrer"
                      className="h-12 w-12 rounded-2xl object-cover ring-2 ring-white/30"
                    />
                  ) : (
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/20 text-xl font-extrabold text-white ring-2 ring-white/30">
                      {user?.name?.charAt(0).toUpperCase() || "U"}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold text-white">
                      {user?.name || "Welcome"}
                    </p>
                    <p className="truncate text-[11px] text-orange-100">
                      {user?.email}
                    </p>
                    <span className="mt-1 inline-block rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold text-white">
                      Pet owner
                    </span>
                  </div>
                </div>
              </div>

              {/* Desktop nav */}
              <nav className="hidden space-y-1 p-3 md:block">
                {sidebarLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                      isActive(link.href)
                        ? "bg-orange-500 text-white shadow-md shadow-orange-500/20"
                        : "text-gray-600 hover:bg-orange-50 hover:text-orange-600"
                    }`}
                  >
                    {link.icon}
                    {link.label}
                  </Link>
                ))}

                <div className="mt-2 border-t border-gray-100 pt-2">
                  <button
                    onClick={handleSignOut}
                    className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-50"
                  >
                    <MdLogout size={19} />
                    Logout
                  </button>
                  <Link
                    href="/"
                    className="mt-1 flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-gray-400 transition hover:bg-gray-50 hover:text-gray-600"
                  >
                    <MdArrowBack size={19} />
                    Back to site
                  </Link>
                </div>
              </nav>
            </div>

            {/* Mobile nav */}
            <div className="mt-3 md:hidden">
              <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
                {sidebarLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition ${
                      isActive(link.href)
                        ? "border-orange-500 bg-orange-500 text-white"
                        : "border-gray-200 bg-white text-gray-600"
                    }`}
                  >
                    {link.icon}
                    {link.label}
                  </Link>
                ))}
                <button
                  onClick={handleSignOut}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-red-200 bg-white px-3.5 py-2 text-xs font-bold text-red-500"
                >
                  <MdLogout size={15} /> Logout
                </button>
              </div>
            </div>
          </aside>

          {/* Main */}
          <main className="min-w-0 flex-1">
            <div className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm sm:p-7">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
