import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { MdPets, MdArrowForward, MdVerified } from "react-icons/md";
import { FaHeart, FaHandshake } from "react-icons/fa";
import { FaSyringe, FaEarthAmericas } from "react-icons/fa6";
import { BsCashCoin } from "react-icons/bs";
import { GiHealthNormal } from "react-icons/gi";

const reasons = [
  {
    icon: <FaHeart size={20} />,
    title: "Save a life",
    description:
      "Adoption gives a homeless pet a second chance — and gives you a best friend for life.",
    tone: "bg-rose-50 text-rose-500",
  },
  {
    icon: <MdPets size={22} />,
    title: "A loyal companion",
    description:
      "Pets offer unconditional love, routine and a reason to get up and move every day.",
    tone: "bg-orange-50 text-orange-500",
  },
  {
    icon: <GiHealthNormal size={22} />,
    title: "Better well-being",
    description:
      "Time with pets lowers stress, eases loneliness and keeps your heart happier.",
    tone: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: <BsCashCoin size={20} />,
    title: "Affordable adoption",
    description:
      "Adoption fees are far lower than breeder prices — and often include health checks.",
    tone: "bg-amber-50 text-amber-600",
  },
  {
    icon: <FaSyringe size={18} />,
    title: "Health checked",
    description:
      "Listings include vaccination and health status so you know exactly what to expect.",
    tone: "bg-sky-50 text-sky-600",
  },
  {
    icon: <FaHandshake size={20} />,
    title: "Ongoing support",
    description:
      "From your first request to the first week at home, the PawNest community has your back.",
    tone: "bg-violet-50 text-violet-600",
  },
];

export default function WhyAdopt() {
  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-24">
      <div className="pointer-events-none absolute -right-32 top-24 h-80 w-80 rounded-full bg-orange-50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          {/* Left */}
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-orange-600">
              <MdPets size={14} /> Why adopt
            </span>

            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-4xl lg:text-[2.65rem]">
              Give love.
              <br />
              <span className="text-orange-500">Get love back.</span>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-500 md:text-base">
              Adopting a pet is one of the most rewarding decisions you can
              make. You save a life, and in return you gain a loyal companion
              who thinks you hung the moon.
            </p>

            <div className="mt-7 rounded-3xl border border-orange-100 bg-gradient-to-br from-orange-500 to-orange-600 p-6 text-white shadow-xl shadow-orange-500/20">
              <FaHeart className="text-orange-200" size={22} />
              <p className="mt-3 text-lg font-extrabold leading-snug">
                &ldquo;Saving one pet will not change the world, but for that
                one pet, the world will change forever.&rdquo;
              </p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-orange-100">
                The PawNest promise
              </p>
              <div className="mt-5 flex items-center gap-2 border-t border-white/20 pt-4 text-xs text-orange-50">
                <MdVerified size={15} />
                Verified owners · Transparent listings
              </div>
            </div>

            <Link
              href="/all-pets"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-orange-600 transition hover:text-orange-700"
            >
              Meet the pets waiting for you
              <MdArrowForward
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </Reveal>

          {/* Right */}
          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((reason, index) => (
              <Reveal key={reason.title} delay={index * 70}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-100 hover:shadow-soft">
                  <span
                    className={`inline-grid h-11 w-11 place-items-center rounded-2xl ${reason.tone} transition-transform duration-300 group-hover:scale-110`}
                  >
                    {reason.icon}
                  </span>
                  <h3 className="mt-4 text-base font-extrabold text-gray-900">
                    {reason.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
                    {reason.description}
                  </p>
                  <FaEarthAmericas className="absolute -bottom-4 -right-4 text-5xl text-gray-50 transition group-hover:text-orange-50" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
