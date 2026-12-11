"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import PetCard from "@/components/ui/PetCard";
import { FaDog, FaCat, FaDove, FaPaw, FaRegSmile } from "react-icons/fa";
import { GiRabbit } from "react-icons/gi";
import { MdArrowForward } from "react-icons/md";

const tabs = [
  { key: "All", label: "All Pets", icon: <FaPaw size={12} /> },
  { key: "Dog", label: "Dogs", icon: <FaDog size={12} /> },
  { key: "Cat", label: "Cats", icon: <FaCat size={12} /> },
  { key: "Bird", label: "Birds", icon: <FaDove size={12} /> },
  { key: "Rabbit", label: "Rabbits", icon: <GiRabbit size={12} /> },
];

export default function FeaturedPetsClient({ pets = [] }) {
  const [activeTab, setActiveTab] = useState("All");

  const counts = useMemo(() => {
    const map = { All: pets.length };
    pets.forEach((pet) => {
      map[pet.species] = (map[pet.species] || 0) + 1;
    });
    return map;
  }, [pets]);

  const filtered = useMemo(() => {
    const list =
      activeTab === "All"
        ? pets
        : pets.filter((pet) => pet.species === activeTab);
    return list.slice(0, 6);
  }, [pets, activeTab]);

  if (pets.length === 0) {
    return (
      <div className="mt-10 rounded-3xl border border-dashed border-orange-200 bg-orange-50/60 px-6 py-16 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white text-orange-400 shadow-sm">
          <FaPaw size={28} />
        </span>
        <p className="mt-4 text-lg font-bold text-gray-800">
          New friends are on the way
        </p>
        <p className="mx-auto mt-1 max-w-sm text-sm text-gray-500">
          No featured pets yet. Check the full listings — new pets are added
          regularly.
        </p>
        <Link
          href="/all-pets"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-600"
        >
          Browse all pets <MdArrowForward size={15} />
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8">
      {/* Filter tabs */}
      <div className="no-scrollbar -mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition ${
                isActive
                  ? "border-orange-500 bg-orange-500 text-white shadow-md shadow-orange-500/20"
                  : "border-gray-200 bg-white text-gray-500 hover:border-orange-300 hover:text-orange-500"
              }`}
            >
              {tab.icon}
              {tab.label}
              <span
                className={`rounded-full px-1.5 text-[10px] ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {counts[tab.key] || 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div
        key={activeTab}
        className="mt-6 grid animate-fade-up grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((pet, i) => (
          <PetCard key={pet._id} pet={pet} priority={i < 3} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-orange-200 bg-orange-50/50 py-14 text-center">
          <FaRegSmile className="mx-auto text-4xl text-orange-300" />
          <p className="mt-3 text-sm font-semibold text-gray-600">
            No {activeTab.toLowerCase()}s featured right now.
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Try another category or browse every listing.
          </p>
        </div>
      )}

      <div className="mt-8 text-center md:hidden">
        <Link
          href="/all-pets"
          className="inline-flex items-center gap-2 rounded-xl border-2 border-orange-400 px-7 py-3 text-sm font-bold text-orange-500 transition hover:bg-orange-50"
        >
          View all pets <MdArrowForward size={15} />
        </Link>
      </div>
    </div>
  );
}
