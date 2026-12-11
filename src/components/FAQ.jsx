"use client";

import { useState } from "react";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { MdPets, MdArrowForward, MdEmail } from "react-icons/md";
import { FaPlus, FaQuestionCircle } from "react-icons/fa";

const faqs = [
  {
    question: "How does the adoption process work?",
    answer:
      "Browse the listings, open a pet's profile and send an adoption request with your preferred pickup date. The owner reviews every request, approves one adopter and marks the pet as adopted. You can follow each step in My Requests.",
  },
  {
    question: "Is there an adoption fee?",
    answer:
      "Yes — each owner sets a fair adoption fee, shown clearly on the pet's card and profile. The fee helps cover food, vaccinations and veterinary care. PawNest itself does not charge you to apply.",
  },
  {
    question: "Can I meet the pet before adopting?",
    answer:
      "Absolutely. We recommend arranging a meet-and-greet with the owner before the handover. Use the message field in your adoption request to introduce yourself and ask any questions.",
  },
  {
    question: "What happens after I send a request?",
    answer:
      "Your request appears in My Requests with a Pending status. When the owner approves it, the status changes to Approved and the pet is marked adopted. If another adopter is approved first, your request is automatically updated to Rejected.",
  },
  {
    question: "Can I cancel a request?",
    answer:
      "Yes. Pending requests can be cancelled at any time from the My Requests page. The pet becomes available to other applicants again.",
  },
  {
    question: "Can I list my own pet for adoption?",
    answer:
      "Yes. Create a free account, open the dashboard and choose Add Pet. Add photos, health details, vaccination status and a fair fee — then manage every request from My Listings.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Left */}
          <Reveal>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-orange-600">
              <MdPets size={14} /> Frequently asked
            </span>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-4xl">
              Questions before
              <br />
              <span className="text-orange-500">you say hello?</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-500">
              Here are the answers adopters and owners ask for most. Still
              curious? Reach out — a real person will reply.
            </p>

            <div className="mt-7 rounded-3xl border border-orange-100 bg-orange-50/60 p-5">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-orange-500 shadow-sm">
                <FaQuestionCircle size={20} />
              </span>
              <h3 className="mt-3 text-base font-extrabold text-gray-900">
                Still have a question?
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-gray-500">
                Send us a note and we will help you choose the right next step.
              </p>
              <a
                href="mailto:mohammadsajibulislam2024@gmail.com"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-orange-600 shadow-sm ring-1 ring-orange-100 transition hover:bg-orange-500 hover:text-white"
              >
                <MdEmail size={15} /> Email PawNest
              </a>
            </div>
          </Reveal>

          {/* Accordion */}
          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = open === index;
              return (
                <Reveal key={faq.question} delay={index * 50}>
                  <div
                    className={`overflow-hidden rounded-2xl border transition-colors ${
                      isOpen
                        ? "border-orange-200 bg-orange-50/40"
                        : "border-gray-100 bg-white hover:border-orange-100"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center gap-3 px-5 py-4 text-left"
                    >
                      <span
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-extrabold ${
                          isOpen
                            ? "bg-orange-500 text-white"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`flex-1 text-sm font-bold ${
                          isOpen ? "text-orange-700" : "text-gray-800"
                        }`}
                      >
                        {faq.question}
                      </span>
                      <FaPlus
                        size={12}
                        className={`shrink-0 text-orange-500 transition-transform duration-300 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      />
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 pl-[3.75rem] text-sm leading-relaxed text-gray-500">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}

            <Reveal delay={320}>
              <Link
                href="/all-pets"
                className="group mt-2 inline-flex items-center gap-2 text-sm font-bold text-orange-600 transition hover:text-orange-700"
              >
                Ready to start? Browse the pets
                <MdArrowForward
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
