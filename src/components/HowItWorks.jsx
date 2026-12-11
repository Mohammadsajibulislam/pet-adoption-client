"use client";

import { useState } from "react";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import {
  MdSearch,
  MdSend,
  MdVerified,
  MdPlaylistAdd,
  MdFormatListBulleted,
  MdArrowForward,
  MdPets,
} from "react-icons/md";
import { FaHeart, FaCheck, FaHandshake } from "react-icons/fa6";

const journeys = {
  adopter: {
    label: "I'm adopting",
    heading: "From first click to first cuddle.",
    description:
      "A clear four-step journey designed to remove the guesswork from adoption. Every request is tracked from pending to approved.",
    steps: [
      {
        title: "Browse & filter",
        description:
          "Search by species, breed or location. Save the pets that catch your eye.",
        icon: <MdSearch size={21} />,
        color: "bg-orange-100 text-orange-600",
      },
      {
        title: "Send a request",
        description:
          "Choose a pickup date and tell the owner a little about yourself.",
        icon: <MdSend size={20} />,
        color: "bg-sky-100 text-sky-600",
      },
      {
        title: "Get approved",
        description:
          "The owner reviews every applicant and approves the best match.",
        icon: <MdVerified size={21} />,
        color: "bg-emerald-100 text-emerald-600",
      },
      {
        title: "Bring them home",
        description:
          "Meet your new companion, complete the handover and start your life together.",
        icon: <FaHeart size={18} />,
        color: "bg-rose-100 text-rose-500",
      },
    ],
    cta: { href: "/all-pets", label: "Start browsing" },
  },
  owner: {
    label: "I'm rehoming",
    heading: "Find the right family, faster.",
    description:
      "List a pet in minutes, review every adoption request in one dashboard and approve with confidence. Other requests update automatically.",
    steps: [
      {
        title: "Create a listing",
        description:
          "Add photos, health details, vaccination status and a fair adoption fee.",
        icon: <MdPlaylistAdd size={21} />,
        color: "bg-orange-100 text-orange-600",
      },
      {
        title: "Review requests",
        description:
          "See every applicant's message and preferred pickup date in one place.",
        icon: <MdFormatListBulleted size={20} />,
        color: "bg-sky-100 text-sky-600",
      },
      {
        title: "Approve a match",
        description:
          "One tap approves the adopter, rejects the rest and marks the pet adopted.",
        icon: <FaCheck size={17} />,
        color: "bg-emerald-100 text-emerald-600",
      },
      {
        title: "Hand over with confidence",
        description:
          "Keep your listings current and track every pet you have rehomed.",
        icon: <FaHandshake size={19} />,
        color: "bg-violet-100 text-violet-600",
      },
    ],
    cta: { href: "/dashboard/add-pet", label: "List a pet" },
  },
};

export default function HowItWorks() {
  const [mode, setMode] = useState("adopter");
  const journey = journeys[mode];

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-cream py-16 md:py-24"
    >
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-orange-100/70 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left column */}
          <Reveal>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-orange-600">
              <MdPets size={14} /> How it works
            </span>

            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-4xl lg:text-[2.65rem]">
              Two journeys.
              <br />
              One happy ending.
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-500 md:text-base">
              Whether you are looking for a companion or rehoming a pet, PawNest
              gives both sides a simple, transparent workflow.
            </p>

            {/* Toggle */}
            <div className="mt-7 inline-flex rounded-2xl border border-orange-100 bg-white p-1 shadow-sm">
              {Object.entries(journeys).map(([key, value]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setMode(key)}
                  className={`rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                    mode === key
                      ? "bg-orange-500 text-white shadow-md shadow-orange-500/25"
                      : "text-gray-500 hover:text-orange-500"
                  }`}
                >
                  {value.label}
                </button>
              ))}
            </div>

            <div key={`copy-${mode}`} className="mt-6 animate-fade-up">
              <h3 className="text-lg font-bold text-gray-900">
                {journey.heading}
              </h3>
              <p className="mt-1.5 max-w-md text-sm leading-relaxed text-gray-500">
                {journey.description}
              </p>
            </div>

            <Link
              href={journey.cta.href}
              className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-gray-800"
            >
              {journey.cta.label}
              <MdArrowForward
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <p className="mt-4 text-xs text-gray-400">
              Free to list · Cancel requests anytime · No hidden fees
            </p>
          </Reveal>

          {/* Steps */}
          <div
            key={mode}
            className="grid animate-fade-up gap-4 sm:grid-cols-2"
          >
            {journey.steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 90}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-orange-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-soft">
                  <span className="pointer-events-none absolute -right-2 -top-4 text-[5.5rem] font-extrabold leading-none text-orange-50 transition group-hover:text-orange-100/80">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="relative">
                    <span
                      className={`inline-grid h-11 w-11 place-items-center rounded-2xl ${step.color}`}
                    >
                      {step.icon}
                    </span>
                    <h4 className="mt-4 text-base font-extrabold text-gray-900">
                      {step.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
                      {step.description}
                    </p>
                  </div>

                  <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-orange-400 to-amber-300 transition-all duration-500 group-hover:w-full" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
