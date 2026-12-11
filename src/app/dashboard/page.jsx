"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import {
  MdPets,
  MdPlaylistAdd,
  MdFormatListBulleted,
  MdTrendingUp,
  MdArrowForward,
  MdCheckCircle,
} from "react-icons/md";
import { FaPaw, FaLightbulb } from "react-icons/fa";
import CountUp from "@/components/ui/CountUp";

const DashboardPage = () => {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const [stats, setStats] = useState({ total: 0, available: 0, adopted: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!user?.email) return;
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/pets/owner/${user.email}`
        );
        if (!res.ok) throw new Error("Failed");
        const pets = await res.json();
        const list = Array.isArray(pets) ? pets : [];
        setStats({
          total: list.length,
          available: list.filter((p) => p.status === "available").length,
          adopted: list.filter((p) => p.status === "adopted").length,
        });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchStats();
  }, [user]);

  const adoptionRate =
    stats.total > 0 ? Math.round((stats.adopted / stats.total) * 100) : 0;

  const cards = [
    {
      href: "/dashboard/my-listings",
      icon: <MdFormatListBulleted size={24} />,
      tone: "bg-orange-100 text-orange-600",
      hover: "hover:border-orange-200",
      label: "My Listings",
      description: "Manage every pet, request and status",
      stat: stats.total,
    },
    {
      href: "/dashboard/add-pet",
      icon: <MdPlaylistAdd size={24} />,
      tone: "bg-sky-100 text-sky-600",
      hover: "hover:border-sky-200",
      label: "Add a Pet",
      description: "Create a new adoption listing",
      stat: null,
    },
    {
      href: "/my-requests",
      icon: <MdPets size={24} />,
      tone: "bg-emerald-100 text-emerald-600",
      hover: "hover:border-emerald-200",
      label: "My Requests",
      description: "Track the pets you have applied for",
      stat: null,
    },
  ];

  return (
    <div>
      {/* Welcome */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 p-6 text-white sm:p-8">
        <FaPaw className="pointer-events-none absolute -right-6 -top-6 text-8xl text-white/5" />
        <div className="pointer-events-none absolute -bottom-16 right-16 h-40 w-40 rounded-full bg-orange-500/20 blur-2xl" />

        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-center gap-4">
            {user?.image ? (
              <Image
                src={user.image}
                alt={user.name || "Profile"}
                width={64}
                height={64}
                referrerPolicy="no-referrer"
                className="h-16 w-16 rounded-2xl object-cover ring-2 ring-white/20"
              />
            ) : (
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white/10 text-2xl font-extrabold text-white ring-2 ring-white/20">
                {user?.name?.charAt(0).toUpperCase() || "U"}
              </div>
            )}
            <div>
              <p className="text-xs font-medium text-gray-400">Welcome back,</p>
              <h1 className="text-2xl font-extrabold">{user?.name}</h1>
              <p className="mt-0.5 text-xs text-gray-400">{user?.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: "Total pets", value: stats.total },
              { label: "Available", value: stats.available },
              { label: "Adopted", value: stats.adopted },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-white/[0.06] px-4 py-3 text-center ring-1 ring-white/10"
              >
                <p className="text-2xl font-extrabold text-white">
                  {loading ? "…" : <CountUp value={item.value} />}
                </p>
                <p className="text-[10px] font-medium text-gray-400">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="mb-6 mt-7 flex items-center gap-2">
        <MdTrendingUp className="text-orange-500" size={19} />
        <h2 className="text-base font-extrabold text-gray-900">
          Quick actions
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <Link key={card.href} href={card.href}>
            <div
              className={`group h-full rounded-2xl border border-gray-100 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft ${card.hover}`}
            >
              <div className="flex items-start justify-between">
                <span
                  className={`grid h-11 w-11 place-items-center rounded-2xl ${card.tone} transition group-hover:scale-110`}
                >
                  {card.icon}
                </span>
                <MdArrowForward
                  size={16}
                  className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-orange-500"
                />
              </div>
              <h3 className="mt-3 text-sm font-extrabold text-gray-900">
                {card.label}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-500">
                {card.description}
              </p>
              {card.stat !== null && (
                <p className="mt-3 inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-bold text-orange-600">
                  {card.stat} total
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom row */}
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {/* Listing health */}
        <div className="rounded-2xl border border-orange-100 bg-orange-50/60 p-5">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-gray-900">
              <FaPaw className="text-orange-500" size={15} /> Listing health
            </h3>
            <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-orange-600">
              {adoptionRate}% adopted
            </span>
          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-gradient-to-r from-orange-400 to-amber-400 transition-all duration-700"
              style={{ width: `${adoptionRate}%` }}
            />
          </div>

          <p className="mt-2 text-[11px] text-gray-500">
            {stats.total === 0
              ? "Add your first pet to start tracking your adoption rate."
              : `${stats.adopted} of ${stats.total} listings have found a home.`}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-white p-3">
              <p className="text-lg font-extrabold text-green-600">
                {stats.available}
              </p>
              <p className="text-[10px] font-medium text-gray-400">
                Still available
              </p>
            </div>
            <div className="rounded-xl bg-white p-3">
              <p className="text-lg font-extrabold text-orange-500">
                {stats.adopted}
              </p>
              <p className="text-[10px] font-medium text-gray-400">
                Rehomed
              </p>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5">
          <h3 className="flex items-center gap-2 text-sm font-extrabold text-gray-900">
            <FaLightbulb className="text-amber-400" size={15} /> Better listing
            tips
          </h3>
          <ul className="mt-3 space-y-2">
            {[
              "Use bright, high-quality photos of your pet",
              "Write an honest, detailed description",
              "Set a fair adoption fee",
              "Respond to requests quickly",
            ].map((tip) => (
              <li
                key={tip}
                className="flex items-start gap-2 text-xs leading-relaxed text-gray-600"
              >
                <MdCheckCircle
                  size={14}
                  className="mt-0.5 shrink-0 text-green-500"
                />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
