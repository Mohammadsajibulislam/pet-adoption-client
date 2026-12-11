import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { MdPets, MdVerified, MdArrowForward } from "react-icons/md";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const stories = [
  {
    name: "Sarah Mitchell",
    initials: "SM",
    gradient: "from-orange-400 to-amber-500",
    pet: "Max",
    petType: "Golden Retriever",
    location: "Austin, TX",
    text: "Max was shy for the first week, but now he greets us at the door like we have been gone for years. Sending that adoption request was the best decision we ever made.",
    featured: true,
  },
  {
    name: "James Lee",
    initials: "JL",
    gradient: "from-sky-400 to-indigo-500",
    pet: "Luna",
    petType: "Siamese Cat",
    location: "Seattle, WA",
    text: "Luna cuddles with us every night. She filled a quiet space in our home we did not even know was there.",
    featured: false,
  },
  {
    name: "Priya Kapoor",
    initials: "PK",
    gradient: "from-emerald-400 to-teal-500",
    pet: "Tweety",
    petType: "Parakeet",
    location: "Chicago, IL",
    text: "Tweety chirps every morning and the whole house feels alive. The owner was kind, responsive and made the handover so easy.",
    featured: false,
  },
];

export default function SuccessStories() {
  const featured = stories.find((story) => story.featured);
  const others = stories.filter((story) => !story.featured);

  return (
    <section
      id="success-stories"
      className="relative overflow-hidden bg-orange-50/70 py-16 md:py-24"
    >
      <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-orange-100/80 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-orange-600">
            <MdPets size={14} /> Happy families
          </span>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-4xl lg:text-[2.65rem]">
            Success stories that{" "}
            <span className="text-orange-500">start with a request</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-500 md:text-base">
            Real adopters, real pets and real happy endings. These are a few of
            the families who found each other through PawNest.
          </p>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Featured */}
          {featured && (
            <Reveal>
              <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 p-7 text-white shadow-2xl shadow-gray-900/20 md:p-9">
                <FaQuoteLeft
                  className="absolute right-6 top-6 text-6xl text-white/5"
                  size={72}
                />

                <div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-500/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-green-300 ring-1 ring-green-400/20">
                      <MdVerified size={12} /> Verified adoption
                    </span>
                    <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-orange-200">
                      {featured.location}
                    </span>
                  </div>

                  <div className="mt-5 flex gap-1 text-orange-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FaStar key={i} size={13} />
                    ))}
                  </div>

                  <p className="mt-5 text-lg font-medium leading-relaxed text-gray-100 md:text-xl">
                    &ldquo;{featured.text}&rdquo;
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br ${featured.gradient} text-xs font-extrabold text-white ring-2 ring-white/20`}
                    >
                      {featured.initials}
                    </span>
                    <div>
                      <p className="text-sm font-bold">{featured.name}</p>
                      <p className="text-xs text-gray-400">
                        Adopted {featured.pet} · {featured.petType}
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/all-pets"
                    className="group inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-bold text-white ring-1 ring-white/15 transition hover:bg-orange-500 hover:ring-orange-500"
                  >
                    Find your match
                    <MdArrowForward
                      size={14}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          )}

          {/* Others */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {others.map((story, index) => (
              <Reveal key={story.name} delay={100 + index * 100}>
                <article className="flex h-full flex-col rounded-3xl border border-orange-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-orange-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <FaStar key={i} size={11} />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-green-600">
                      <MdVerified size={11} /> Verified
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    &ldquo;{story.text}&rdquo;
                  </p>

                  <div className="mt-auto flex items-center gap-2.5 pt-4">
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br ${story.gradient} text-[10px] font-extrabold text-white`}
                    >
                      {story.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-gray-800">
                        {story.name}
                      </p>
                      <p className="truncate text-[10px] text-gray-400">
                        Adopted {story.pet} · {story.petType}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
