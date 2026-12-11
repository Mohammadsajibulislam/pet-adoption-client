"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import {
  MdEmail,
  MdSend,
  MdCheckCircle,
  MdPets,
  MdNotificationsActive,
} from "react-icons/md";
import { FaPaw, FaHeart, FaBell } from "react-icons/fa";

const benefits = [
  "Weekly pet adoption updates",
  "New arrival notifications",
  "Adoption tips and happy stories",
];

export default function Newsletter() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubscribe = async (event) => {
    event.preventDefault();

    if (!form.email) {
      toast.error("Please enter your email!");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/subscribe`,
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.message || "Could not subscribe right now.");
      }

      toast.success(data.message || "Subscribed successfully! 🐾");
      setDone(true);
      setForm({ name: "", email: "" });
    } catch (error) {
      toast.error(error.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="newsletter" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-orange-500 via-orange-500 to-orange-600 p-6 shadow-2xl shadow-orange-500/20 sm:p-10 md:p-12">
          {/* Decorations */}
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute right-1/3 top-10 h-24 w-24 rounded-full bg-white/5" />
          <FaPaw className="pointer-events-none absolute right-10 top-10 animate-float text-white/15" size={54} />
          <FaPaw className="pointer-events-none absolute bottom-8 left-1/2 hidden animate-float-slow text-white/10 md:block" size={36} />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_0.95fr] lg:gap-12">
            {/* Left */}
            <div className="text-white">
              <div className="flex items-center gap-2.5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15 ring-1 ring-white/20">
                  <FaBell size={17} />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-orange-100">
                  Newsletter
                </span>
              </div>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-4xl">
                Be first to meet
                <br />
                <span className="text-orange-200">the new arrivals.</span>
              </h2>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-orange-100">
                Get a short weekly digest of new pets, adoption tips and happy
                endings. No noise, no spam — just the good stuff.
              </p>

              <ul className="mt-5 space-y-2">
                {benefits.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-orange-50"
                  >
                    <FaPaw size={11} className="shrink-0 text-orange-200" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-medium text-orange-50 ring-1 ring-white/15">
                <MdNotificationsActive size={15} className="text-orange-200" />
                One email a week. Unsubscribe anytime.
              </div>
            </div>

            {/* Right card */}
            <div className="rounded-3xl bg-white p-5 shadow-xl shadow-orange-900/15 sm:p-6">
              {done ? (
                <div className="animate-fade-up py-6 text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-green-100 text-green-600">
                    <MdCheckCircle size={30} />
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold text-gray-900">
                    You are on the list!
                  </h3>
                  <p className="mx-auto mt-1 max-w-xs text-sm leading-relaxed text-gray-500">
                    Keep an eye on your inbox — the next round of new arrivals
                    will land there soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setDone(false)}
                    className="mt-5 text-xs font-bold text-orange-600 transition hover:text-orange-700"
                  >
                    Add another email
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2">
                    <FaHeart size={15} className="text-orange-500" />
                    <h3 className="text-base font-extrabold text-gray-900">
                      Join the PawNest community
                    </h3>
                  </div>
                  <p className="mt-1 text-xs text-gray-400">
                    Takes 10 seconds. Zero commitment.
                  </p>

                  <form onSubmit={handleSubscribe} className="mt-5 space-y-4">
                    <div>
                      <label
                        htmlFor="newsletter-name"
                        className="mb-1.5 block text-[11px] font-bold uppercase tracking-wide text-gray-500"
                      >
                        Your name
                      </label>
                      <input
                        id="newsletter-name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition placeholder:text-gray-300 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="newsletter-email"
                        className="mb-1.5 block text-[11px] font-bold uppercase tracking-wide text-gray-500"
                      >
                        Email address
                      </label>
                      <div className="relative">
                        <MdEmail
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                          size={17}
                        />
                        <input
                          id="newsletter-email"
                          name="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-gray-300 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="shine flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {loading ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                          Subscribing…
                        </>
                      ) : (
                        <>
                          <MdSend size={17} /> Subscribe now
                        </>
                      )}
                    </button>
                  </form>

                  <p className="mt-3 flex items-center justify-center gap-1 text-center text-[11px] text-gray-400">
                    <MdPets size={13} /> No spam. Unsubscribe at any time.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
