"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  MdArrowForward,
  MdArrowBack,
  MdPets,
  MdCheckCircle,
} from "react-icons/md";
import { FaDog, FaCat, FaDove, FaPaw, FaMagic } from "react-icons/fa";
import { GiRabbit } from "react-icons/gi";

const questions = [
  {
    key: "species",
    title: "What kind of companion are you dreaming of?",
    hint: "Pick the one that makes you smile.",
    options: [
      { value: "Dog", label: "A dog", icon: <FaDog size={18} /> },
      { value: "Cat", label: "A cat", icon: <FaCat size={18} /> },
      { value: "Bird", label: "A bird", icon: <FaDove size={18} /> },
      { value: "Rabbit", label: "A rabbit", icon: <GiRabbit size={18} /> },
      { value: "any", label: "Surprise me", icon: <FaMagic size={17} /> },
    ],
  },
  {
    key: "activity",
    title: "How active is your lifestyle?",
    hint: "Be honest — your match will thank you.",
    options: [
      { value: "Very active", label: "Very active", icon: "🏃" },
      { value: "Moderate", label: "Moderately active", icon: "🚶" },
      { value: "Relaxed", label: "Mostly relaxed", icon: "🛋️" },
    ],
  },
  {
    key: "time",
    title: "How much time can you give each day?",
    hint: "Time together is the best part.",
    options: [
      { value: "3+ hours", label: "3+ hours", icon: "☀️" },
      { value: "1–2 hours", label: "1–2 hours", icon: "🌤️" },
      { value: "Under 1 hour", label: "Under 1 hour", icon: "🌙" },
    ],
  },
];

const speciesCopy = {
  Dog: {
    label: "a dog",
    icon: <FaDog size={34} />,
    text: "You have the energy for walks, play and a loyal shadow by your side. Filter the listings for dogs and meet your new running buddy.",
    species: "Dog",
  },
  Cat: {
    label: "a cat",
    icon: <FaCat size={34} />,
    text: "Independent but deeply affectionate — a cat fits your rhythm. Start with the cats and look for a personality that matches yours.",
    species: "Cat",
  },
  Bird: {
    label: "a bird",
    icon: <FaDove size={34} />,
    text: "You will love the morning songs and quiet companionship. Browse the birds and find a feathered friend who lights up your home.",
    species: "Bird",
  },
  Rabbit: {
    label: "a rabbit",
    icon: <GiRabbit size={34} />,
    text: "Gentle, curious and full of personality. A rabbit could be the calm companion your home has been missing.",
    species: "Rabbit",
  },
  any: {
    label: "a surprise companion",
    icon: <FaPaw size={34} />,
    text: "You are open to whatever love walks through the door. Browse every listing and let the right pair of eyes choose you.",
    species: "all",
  },
};

export default function FindYourMatch() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const isResult = step >= questions.length;
  const progress = isResult
    ? 100
    : Math.round((step / questions.length) * 100);

  const result = useMemo(() => {
    const match = speciesCopy[answers.species] || speciesCopy.any;
    return { ...match, activity: answers.activity, time: answers.time };
  }, [answers]);

  const choose = (key, value) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    if (step < questions.length - 1) {
      setStep((s) => s + 1);
    } else {
      setStep(questions.length);
    }
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
  };

  const current = questions[step];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-cream to-white py-16 md:py-24">
      <div className="pointer-events-none absolute -left-20 top-1/3 h-64 w-64 animate-blob rounded-full bg-orange-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Copy */}
          <div>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-orange-600">
              <MdPets size={14} /> Find your match
            </span>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-4xl lg:text-[2.65rem]">
              Not sure who you are
              <br />
              looking for? <span className="text-orange-500">Let&apos;s find out.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-500 md:text-base">
              Three quick questions and we will point you toward the pets that
              fit your home, energy and daily routine.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Takes less than 30 seconds",
                "No sign-up required",
                "Sends you straight to matching pets",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm font-medium text-gray-600"
                >
                  <MdCheckCircle className="text-green-500" size={17} />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-center gap-3 rounded-2xl border border-orange-100 bg-white/70 p-4 backdrop-blur">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange-100 text-orange-500">
                <FaPaw size={18} />
              </span>
              <p className="text-xs leading-relaxed text-gray-500">
                <span className="font-bold text-gray-700">Good to know:</span>{" "}
                every listing includes species, age, health and vaccination
                details so you can decide with confidence.
              </p>
            </div>
          </div>

          {/* Quiz card */}
          <div className="relative">
            <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-orange-200/40 to-amber-100/40 blur-2xl" />

            <div className="rounded-[2rem] border border-orange-100 bg-white p-5 shadow-[0_30px_70px_-40px_rgba(249,115,22,0.5)] sm:p-7">
              {/* Progress */}
              <div className="mb-6">
                <div className="mb-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  <span>
                    {isResult ? "Your match" : `Question ${step + 1} of ${questions.length}`}
                  </span>
                  <span className="text-orange-500">{progress}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-orange-50">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-orange-400 to-amber-400 transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {!isResult ? (
                <div key={step} className="animate-fade-up">
                  <h3 className="text-lg font-extrabold leading-snug text-gray-900">
                    {current.title}
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">{current.hint}</p>

                  <div className="mt-5 space-y-2.5">
                    {current.options.map((option) => {
                      const selected = answers[current.key] === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => choose(current.key, option.value)}
                          className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${
                            selected
                              ? "border-orange-400 bg-orange-50 text-orange-700"
                              : "border-gray-200 bg-white text-gray-600 hover:-translate-y-0.5 hover:border-orange-300 hover:bg-orange-50/50 hover:text-orange-600"
                          }`}
                        >
                          <span
                            className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${
                              selected
                                ? "bg-orange-500 text-white"
                                : "bg-gray-100 text-gray-500"
                            }`}
                          >
                            {typeof option.icon === "string" ? (
                              <span className="text-base leading-none">
                                {option.icon}
                              </span>
                            ) : (
                              option.icon
                            )}
                          </span>
                          {option.label}
                          <MdArrowForward
                            size={15}
                            className="ml-auto text-gray-300"
                          />
                        </button>
                      );
                    })}
                  </div>

                  {step > 0 && (
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.max(0, s - 1))}
                      className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-gray-400 transition hover:text-orange-500"
                    >
                      <MdArrowBack size={14} /> Back
                    </button>
                  )}
                </div>
              ) : (
                <div className="animate-fade-up text-center">
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-orange-400 to-amber-500 text-white shadow-lg shadow-orange-500/30">
                    {result.icon}
                  </div>
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-orange-500">
                    You are a great match for
                  </p>
                  <h3 className="mt-1 text-2xl font-extrabold text-gray-900">
                    {result.label}
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-gray-500">
                    {result.text}
                  </p>

                  <div className="mx-auto mt-4 flex max-w-xs flex-wrap justify-center gap-2 text-[11px] font-semibold">
                    {result.activity && (
                      <span className="rounded-full bg-sky-50 px-3 py-1 text-sky-600">
                        {result.activity}
                      </span>
                    )}
                    {result.time && (
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-600">
                        {result.time} daily
                      </span>
                    )}
                  </div>

                  <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                    <Link
                      href={
                        result.species === "all"
                          ? "/all-pets"
                          : `/all-pets?species=${result.species}`
                      }
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 hover:bg-orange-600"
                    >
                      See matching pets <MdArrowForward size={16} />
                    </Link>
                    <button
                      type="button"
                      onClick={restart}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:border-orange-300 hover:text-orange-500"
                    >
                      Start over
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
