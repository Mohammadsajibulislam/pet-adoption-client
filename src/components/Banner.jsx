import Link from "next/link";
import Image from "next/image";
import {
  MdPets,
  MdArrowForward,
  MdVerified,
  MdCheckCircle,
  MdPlayCircle,
} from "react-icons/md";
import {
  FaHeart,
  FaShieldAlt,
  FaPaw,
  FaCheckCircle,
} from "react-icons/fa";
import CountUp from "@/components/ui/CountUp";

const checklist = [
  "Verified pet owners",
  "Health-checked listings",
  "Secure adoption requests",
];

const Banner = ({ stats }) => {
  const hasStats =
    stats &&
    typeof stats.availablePets === "number" &&
    typeof stats.adoptedPets === "number";

  return (
    <section className="relative overflow-hidden hero-mesh">
      {/* Textures */}
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-40" />
      <div className="pointer-events-none absolute -left-24 top-16 h-64 w-64 animate-blob rounded-full bg-orange-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 animate-blob rounded-full bg-amber-200/50 blur-3xl [animation-delay:3s]" />

      {/* Floating paws */}
      <FaPaw className="pointer-events-none absolute left-[6%] top-[22%] hidden animate-float text-orange-200/70 md:block" size={26} />
      <FaPaw className="pointer-events-none absolute right-[8%] top-[16%] hidden animate-float-slow text-orange-300/60 lg:block" size={18} />
      <FaPaw className="pointer-events-none absolute bottom-[18%] left-[42%] hidden animate-float text-orange-200/60 lg:block [animation-delay:2s]" size={20} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-20">
          {/* ── Left ─────────────────────────────── */}
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-orange-600 shadow-sm backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
              </span>
              {hasStats && stats.availablePets > 0
                ? `${stats.availablePets.toLocaleString()} pets are waiting for a home`
                : "Adoption requests are open"}
            </div>

            <h1 className="mt-5 text-[2.6rem] font-extrabold leading-[1.05] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Find your new
              <br />
              <span className="text-gradient">best friend.</span>
            </h1>

            <p className="mt-5 max-w-lg text-sm leading-relaxed text-gray-500 sm:text-base">
              Meet rescued dogs, cats, birds and rabbits from verified owners.
              Browse their stories, send a request and give them the forever
              home they have been waiting for.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/all-pets"
                className="shine group inline-flex items-center gap-2 rounded-2xl bg-orange-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/30 transition hover:-translate-y-0.5 hover:bg-orange-600 active:translate-y-0"
              >
                <MdPets size={19} />
                Adopt Now
                <MdArrowForward
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/#how-it-works"
                className="inline-flex items-center gap-2 rounded-2xl border border-gray-200 bg-white/80 px-6 py-3.5 text-sm font-bold text-gray-700 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-orange-300 hover:text-orange-600"
              >
                <MdPlayCircle size={19} className="text-orange-500" />
                How it works
              </Link>
            </div>

            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5">
              {checklist.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600"
                >
                  <FaCheckCircle className="text-green-500" size={13} />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {[
                  { initials: "SM", color: "from-orange-400 to-amber-500" },
                  { initials: "JL", color: "from-rose-400 to-orange-400" },
                  { initials: "PK", color: "from-emerald-400 to-teal-500" },
                  { initials: "AR", color: "from-sky-400 to-indigo-500" },
                ].map((person) => (
                  <span
                    key={person.initials}
                    className={`grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br ${person.color} text-[10px] font-extrabold text-white ring-2 ring-white`}
                  >
                    {person.initials}
                  </span>
                ))}
              </div>
              <div className="text-xs leading-tight text-gray-500">
                <span className="flex items-center gap-0.5 text-orange-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaHeart key={i} size={9} />
                  ))}
                </span>
                <span className="font-semibold text-gray-700">
                  Loved by adopters
                </span>{" "}
                across the community
              </div>
            </div>
          </div>

          {/* ── Right ────────────────────────────── */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="pointer-events-none absolute -inset-8 rounded-[3.5rem] bg-gradient-to-tr from-orange-300/40 via-amber-200/30 to-white blur-2xl" />

            <div className="relative rounded-[2.6rem] border border-white/80 bg-white/45 p-3 shadow-[0_40px_90px_-45px_rgba(249,115,22,0.6)] backdrop-blur-xl">
              <div className="relative h-[340px] overflow-hidden rounded-[2.1rem] bg-orange-100 sm:h-[430px] lg:h-[500px]">
                <Image
                  src="/hero-banner-pets6.png"
                  alt="Adoptable dogs and cats waiting for a home"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-orange-950/45 via-transparent to-transparent" />

                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/30 bg-white/20 px-4 py-3 backdrop-blur-md">
                  <div className="flex items-center gap-2 text-white">
                    <span className="grid h-8 w-8 place-items-center rounded-xl bg-white/25">
                      <FaPaw size={14} />
                    </span>
                    <div className="leading-tight">
                      <p className="text-xs font-extrabold">Adopt · Love · Repeat</p>
                      <p className="text-[10px] text-white/75">
                        A second chance starts here
                      </p>
                    </div>
                  </div>
                  <span className="hidden items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-orange-600 sm:inline-flex">
                    <MdVerified size={12} /> Verified
                  </span>
                </div>
              </div>
            </div>

            {/* Floating card — approved */}
            <div className="absolute -left-3 top-8 z-20 flex animate-float items-center gap-2.5 rounded-2xl border border-white/70 bg-white/95 px-3.5 py-2.5 shadow-xl shadow-orange-900/10 backdrop-blur sm:-left-6">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-green-100 text-green-600">
                <MdCheckCircle size={19} />
              </span>
              <div className="leading-tight">
                <p className="text-[11px] font-extrabold text-gray-800">
                  Request approved
                </p>
                <p className="text-[10px] text-gray-400">Milo found a home 🎉</p>
              </div>
            </div>

            {/* Floating card — health */}
            <div className="absolute -right-2 bottom-28 z-20 flex animate-float-slow items-center gap-2.5 rounded-2xl border border-white/70 bg-white/95 px-3.5 py-2.5 shadow-xl shadow-orange-900/10 backdrop-blur sm:-right-5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-100 text-orange-500">
                <FaShieldAlt size={16} />
              </span>
              <div className="leading-tight">
                <p className="text-[11px] font-extrabold text-gray-800">
                  Health checked
                </p>
                <p className="text-[10px] text-gray-400">
                  Vaccinated & ready
                </p>
              </div>
            </div>

            {/* Small badge */}
            <div className="absolute -right-1 top-16 z-20 hidden rotate-6 items-center gap-1 rounded-xl bg-orange-500 px-3 py-2 text-[10px] font-bold text-white shadow-lg shadow-orange-500/30 md:flex">
              <FaHeart size={10} /> 100% love
            </div>
          </div>
        </div>

        {/* ── Live stat strip ──────────────────── */}
        {hasStats && (
          <div className="relative z-10 mb-10 grid grid-cols-2 gap-3 rounded-3xl border border-white/70 bg-white/60 p-3 shadow-sm backdrop-blur md:grid-cols-4">
            {[
              {
                value: stats.availablePets,
                label: "Pets available",
                icon: <MdPets size={18} />,
              },
              {
                value: stats.adoptedPets,
                label: "Happy adoptions",
                icon: <FaHeart size={15} />,
              },
              {
                value: stats.owners,
                label: "Verified owners",
                icon: <MdVerified size={17} />,
              },
              {
                value: stats.totalRequests,
                label: "Requests handled",
                icon: <MdCheckCircle size={17} />,
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-3 rounded-2xl px-3 py-2.5 transition hover:bg-white/70"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-orange-100 text-orange-500">
                  {stat.icon}
                </span>
                <div className="leading-tight">
                  <p className="text-lg font-extrabold text-gray-900">
                    <CountUp value={stat.value || 0} suffix="+" />
                  </p>
                  <p className="text-[11px] font-medium text-gray-400">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Banner;
