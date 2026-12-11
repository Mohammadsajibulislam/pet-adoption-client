"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import {
  MdSearch,
  MdFilterList,
  MdVerified,
  MdFormatListBulleted,
  MdDashboard,
  MdEdit,
  MdDelete,
  MdVisibility,
  MdArrowForward,
  MdPets,
  MdCheckCircle,
  MdTrendingUp,
} from "react-icons/md";
import {
  FaDog,
  FaCat,
  FaPaw,
  FaRegHeart,
  FaCheck,
  FaTimes,
  FaLock,
} from "react-icons/fa";
import { GiRabbit } from "react-icons/gi";
import { FiSearch } from "react-icons/fi";

const tabs = [
  {
    id: "discover",
    label: "Discover pets",
    icon: <MdSearch size={18} />,
    title: "Search that feels instant",
    description:
      "Live search, species filters and rich pet profiles pulled straight from MongoDB.",
  },
  {
    id: "requests",
    label: "Review requests",
    icon: <MdFormatListBulleted size={18} />,
    title: "Every applicant, one inbox",
    description:
      "Owners see messages, pickup dates and status. Approving one request auto-rejects the rest.",
  },
  {
    id: "dashboard",
    label: "Owner dashboard",
    icon: <MdDashboard size={18} />,
    title: "A dashboard that does the work",
    description:
      "Track listings, available pets and completed adoptions with role-based access.",
  },
];

function BrowserFrame({ url, children }) {
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-gray-200 bg-white shadow-[0_40px_80px_-40px_rgba(15,23,42,0.45)]">
      <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50/80 px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
        </span>
        <div className="mx-auto flex w-full max-w-[260px] items-center justify-center gap-1.5 rounded-lg bg-white px-3 py-1 text-[10px] font-medium text-gray-400 ring-1 ring-gray-100">
          <FaLock size={8} className="text-green-500" />
          {url}
        </div>
        <span className="h-4 w-10" />
      </div>
      <div className="min-h-[380px] bg-gray-50/60 p-3 sm:p-4">{children}</div>
    </div>
  );
}

function PetMini({ icon, gradient, name, breed, fee }) {
  return (
    <div className="overflow-hidden rounded-xl border border-orange-100 bg-white shadow-sm">
      <div
        className={`relative flex h-20 items-center justify-center bg-gradient-to-br ${gradient}`}
      >
        <span className="text-orange-400/80">{icon}</span>
        <span className="absolute right-1.5 top-1.5 grid h-5 w-5 place-items-center rounded-full bg-white/90 text-gray-300">
          <FaRegHeart size={9} />
        </span>
      </div>
      <div className="p-2.5">
        <div className="flex items-center justify-between gap-1">
          <p className="truncate text-[11px] font-extrabold text-gray-800">
            {name}
          </p>
          <span className="text-[10px] font-bold text-orange-500">{fee}</span>
        </div>
        <p className="truncate text-[9px] text-gray-400">{breed}</p>
        <div className="mt-1.5 flex items-center gap-1 text-[8px] font-semibold text-green-600">
          <span className="h-1 w-1 rounded-full bg-green-500" /> Available
        </div>
      </div>
    </div>
  );
}

function DiscoverMock() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2">
        <FiSearch size={13} className="text-gray-400" />
        <span className="flex-1 text-[10px] text-gray-400">
          Search by name, breed or location…
        </span>
        <span className="rounded-lg bg-orange-500 px-2.5 py-1 text-[9px] font-bold text-white">
          Search
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {["All", "Dogs", "Cats", "Birds", "Rabbits"].map((item, i) => (
          <span
            key={item}
            className={`rounded-full border px-2.5 py-1 text-[9px] font-bold ${
              i === 1
                ? "border-orange-500 bg-orange-500 text-white"
                : "border-gray-200 bg-white text-gray-500"
            }`}
          >
            {item}
          </span>
        ))}
        <span className="ml-auto inline-flex items-center gap-1 text-[9px] font-semibold text-gray-400">
          <MdFilterList size={11} /> Filters
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <PetMini
          icon={<FaDog size={30} />}
          gradient="from-orange-100 to-amber-50"
          name="Milo"
          breed="Golden Retriever"
          fee="$120"
        />
        <PetMini
          icon={<FaCat size={30} />}
          gradient="from-rose-100 to-orange-50"
          name="Luna"
          breed="Siamese"
          fee="$80"
        />
        <PetMini
          icon={<GiRabbit size={30} />}
          gradient="from-emerald-100 to-teal-50"
          name="Clover"
          breed="Holland Lop"
          fee="$60"
        />
      </div>

      <div className="flex items-center justify-between rounded-xl border border-orange-100 bg-white px-3 py-2">
        <span className="text-[9px] font-semibold text-gray-500">
          Showing 3 of 24 available pets
        </span>
        <span className="inline-flex items-center gap-1 rounded-lg bg-orange-50 px-2 py-1 text-[9px] font-bold text-orange-600">
          View all <MdArrowForward size={10} />
        </span>
      </div>
    </div>
  );
}

function RequestsMock() {
  const rows = [
    {
      initials: "SM",
      color: "from-orange-400 to-amber-500",
      name: "Sarah Mitchell",
      email: "sarah@example.com",
      date: "Dec 18",
      status: "pending",
    },
    {
      initials: "JL",
      color: "from-sky-400 to-indigo-500",
      name: "James Lee",
      email: "james@example.com",
      date: "Dec 20",
      status: "approved",
    },
    {
      initials: "PK",
      color: "from-emerald-400 to-teal-500",
      name: "Priya Kapoor",
      email: "priya@example.com",
      date: "Dec 22",
      status: "rejected",
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[12px] font-extrabold text-gray-900">
            Requests for Milo
          </p>
          <p className="text-[9px] text-gray-400">3 applicants · newest first</p>
        </div>
        <span className="rounded-full bg-amber-100 px-2 py-1 text-[9px] font-bold text-amber-600">
          1 pending
        </span>
      </div>

      <div className="space-y-2">
        {rows.map((row) => (
          <div
            key={row.name}
            className="flex items-center gap-2.5 rounded-xl border border-gray-100 bg-white p-2.5"
          >
            <span
              className={`grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br ${row.color} text-[8px] font-extrabold text-white`}
            >
              {row.initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[10px] font-bold text-gray-800">
                {row.name}
              </p>
              <p className="truncate text-[8px] text-gray-400">{row.email}</p>
            </div>
            <span className="hidden text-[8px] text-gray-400 sm:block">
              Pickup {row.date}
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-[8px] font-bold capitalize ${
                row.status === "approved"
                  ? "bg-green-100 text-green-600"
                  : row.status === "rejected"
                  ? "bg-red-100 text-red-500"
                  : "bg-amber-100 text-amber-600"
              }`}
            >
              {row.status}
            </span>
            {row.status === "pending" && (
              <span className="hidden gap-1 sm:flex">
                <span className="grid h-5 w-5 place-items-center rounded-md bg-green-500 text-white">
                  <FaCheck size={8} />
                </span>
                <span className="grid h-5 w-5 place-items-center rounded-md bg-red-500 text-white">
                  <FaTimes size={8} />
                </span>
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-green-100 bg-green-50 px-3 py-2 text-[9px] font-medium text-green-700">
        <MdCheckCircle className="mr-1 inline" size={11} />
        Approving one request automatically updates the pet to “adopted”.
      </div>
    </div>
  );
}

function DashboardMock() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[12px] font-extrabold text-gray-900">
            Owner dashboard
          </p>
          <p className="text-[9px] text-gray-400">Welcome back, Alex</p>
        </div>
        <span className="rounded-lg bg-orange-500 px-2.5 py-1 text-[9px] font-bold text-white">
          + Add pet
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Listings", value: "12", tone: "text-orange-500" },
          { label: "Available", value: "7", tone: "text-green-600" },
          { label: "Adopted", value: "5", tone: "text-rose-500" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-orange-100 bg-white p-2.5 text-center"
          >
            <p className={`text-lg font-extrabold ${stat.tone}`}>{stat.value}</p>
            <p className="text-[8px] font-medium text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-gray-100 bg-white p-2.5">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[10px] font-bold text-gray-700">Recent listings</p>
          <span className="text-[8px] font-semibold text-orange-500">
            Manage all
          </span>
        </div>

        <div className="space-y-2">
          {[
            { name: "Milo", breed: "Golden Retriever", status: "Available", tone: "bg-green-100 text-green-600", from: "from-orange-100" },
            { name: "Luna", breed: "Siamese Cat", status: "Adopted", tone: "bg-rose-100 text-rose-500", from: "from-rose-100" },
          ].map((pet) => (
            <div key={pet.name} className="flex items-center gap-2">
              <span
                className={`grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br ${pet.from} to-white text-orange-400`}
              >
                <FaPaw size={12} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[10px] font-bold text-gray-800">
                  {pet.name}
                </p>
                <p className="truncate text-[8px] text-gray-400">
                  {pet.breed}
                </p>
              </div>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[8px] font-bold ${pet.tone}`}
              >
                {pet.status}
              </span>
              <span className="hidden items-center gap-1 text-gray-300 sm:flex">
                <MdVisibility size={10} />
                <MdEdit size={10} />
                <MdDelete size={10} />
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-violet-100 bg-violet-50 px-3 py-2 text-[9px] font-medium text-violet-600">
        <MdTrendingUp className="mr-1 inline" size={11} />
        Listings with clear photos get 2× more adoption requests.
      </div>
    </div>
  );
}

const mockups = {
  discover: <DiscoverMock />,
  requests: <RequestsMock />,
  dashboard: <DashboardMock />,
};

export default function ProductShowcase() {
  const [active, setActive] = useState("discover");
  const current = tabs.find((tab) => tab.id === active);

  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-orange-200 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-orange-600">
            <MdPets size={14} /> Product tour
          </span>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-4xl lg:text-[2.65rem]">
            A real product,{" "}
            <span className="text-orange-500">not a mockup site</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-500 md:text-base">
            Search, requests and dashboards are all wired to a live Express API
            and MongoDB. Take a quick look around.
          </p>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:items-start lg:gap-10">
          {/* Tabs */}
          <Reveal className="flex flex-col gap-2">
            {tabs.map((tab, index) => {
              const isActive = active === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActive(tab.id)}
                  className={`group flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                    isActive
                      ? "border-orange-200 bg-orange-50/80 shadow-sm"
                      : "border-transparent bg-white hover:border-orange-100 hover:bg-orange-50/40"
                  }`}
                >
                  <span
                    className={`mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl transition ${
                      isActive
                        ? "bg-orange-500 text-white shadow-md shadow-orange-500/25"
                        : "bg-gray-100 text-gray-500 group-hover:bg-white group-hover:text-orange-500"
                    }`}
                  >
                    {tab.icon}
                  </span>
                  <span>
                    <span className="flex items-center gap-2">
                      <span
                        className={`text-sm font-extrabold ${
                          isActive ? "text-gray-900" : "text-gray-700"
                        }`}
                      >
                        {tab.label}
                      </span>
                      <span className="rounded-full bg-white px-1.5 text-[10px] font-bold text-gray-400 ring-1 ring-gray-100">
                        0{index + 1}
                      </span>
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-gray-500">
                      {tab.description}
                    </span>
                  </span>
                </button>
              );
            })}

            <div className="mt-2 flex items-center gap-2 rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
              <MdVerified size={18} className="shrink-0 text-emerald-500" />
              <p className="text-xs font-medium leading-relaxed text-emerald-700">
                Built with authenticated routes, validated inputs and live
                database reads.
              </p>
            </div>
          </Reveal>

          {/* Frame */}
          <Reveal delay={120} className="relative">
            <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-tr from-orange-100 via-amber-50 to-white blur-2xl" />

            <div className="mb-3 flex items-center justify-between px-1">
              <p className="text-xs font-bold text-gray-800">
                {current.title}
              </p>
              <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-semibold text-gray-500">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" />
                Live preview
              </span>
            </div>

            <BrowserFrame url="pawnest.app/app">
              <div key={active} className="animate-fade-up">
                {mockups[active]}
              </div>
            </BrowserFrame>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
