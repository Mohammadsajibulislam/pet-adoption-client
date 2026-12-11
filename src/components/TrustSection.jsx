import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import {
  MdVerified,
  MdHealthAndSafety,
  MdLock,
  MdCheckCircle,
  MdArrowForward,
  MdPets,
} from "react-icons/md";
import { FaShieldAlt, FaClipboardCheck } from "react-icons/fa";

const pillars = [
  {
    icon: <MdVerified size={20} />,
    title: "Verified owner accounts",
    description:
      "Every listing is posted by a signed-in owner, so you always know who you are talking to.",
    tone: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: <MdHealthAndSafety size={21} />,
    title: "Health & vaccination transparency",
    description:
      "Health status and vaccination details are shown on every profile — no surprises.",
    tone: "bg-sky-50 text-sky-600",
  },
  {
    icon: <MdLock size={19} />,
    title: "Secure, protected requests",
    description:
      "Adoption requests are verified with JWT tokens and only visible to the right people.",
    tone: "bg-violet-50 text-violet-600",
  },
  {
    icon: <MdCheckCircle size={20} />,
    title: "One approved adopter per pet",
    description:
      "When an owner approves a match, the pet is marked adopted and other requests update automatically.",
    tone: "bg-orange-50 text-orange-500",
  },
];

const checklist = [
  "Be 18 or older and ready for a lifelong commitment",
  "Have a safe, pet-friendly home environment",
  "Choose a realistic pickup date",
  "Meet the pet before the final handover",
];

export default function TrustSection() {
  return (
    <section className="relative bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
          {/* Left */}
          <div>
            <Reveal>
              <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-orange-600">
                <FaShieldAlt size={12} /> Trust &amp; safety
              </span>
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-4xl">
                Adoption built on trust,
                <br />
                <span className="text-orange-500">not guesswork.</span>
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-gray-500 md:text-base">
                A pet is family. That is why every step — from the listing to
                the handover — is designed to be transparent, accountable and
                safe for both sides.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {pillars.map((pillar, index) => (
                <Reveal key={pillar.title} delay={index * 80}>
                  <div className="flex h-full gap-3 rounded-2xl border border-gray-100 bg-white p-4 transition hover:border-orange-100 hover:shadow-sm">
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${pillar.tone}`}
                    >
                      {pillar.icon}
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-gray-900">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-gray-500">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right card */}
          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-[2rem] border border-orange-100 bg-gradient-to-br from-orange-50 via-white to-amber-50 p-6 shadow-xl shadow-orange-500/10 sm:p-8">
              <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-orange-200/50 blur-2xl" />

              <div className="relative">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-500/30">
                  <FaClipboardCheck size={20} />
                </span>

                <h3 className="mt-4 text-xl font-extrabold text-gray-900">
                  Your adoption checklist
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  A few things to have ready before you apply.
                </p>

                <ul className="mt-5 space-y-3">
                  {checklist.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-green-100 text-green-600">
                        <MdCheckCircle size={14} />
                      </span>
                      <span className="text-sm leading-relaxed text-gray-600">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center gap-2 rounded-2xl bg-white/80 px-4 py-3 text-xs text-gray-500 ring-1 ring-orange-100">
                  <MdPets size={17} className="shrink-0 text-orange-500" />
                  Not sure you are ready? Read the FAQ before you apply.
                </div>

                <Link
                  href="/#faq"
                  className="group mt-4 inline-flex items-center gap-2 text-sm font-bold text-orange-600 transition hover:text-orange-700"
                >
                  Adoption questions, answered
                  <MdArrowForward
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
