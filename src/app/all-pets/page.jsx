"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { FiSearch } from "react-icons/fi";
import {
  MdPets,
  MdFilterList,
  MdSort,
  MdArrowForward,
  MdRefresh,
  MdClose,
} from "react-icons/md";
import { FaDog, FaCat, FaDove, FaPaw, FaRegSmile } from "react-icons/fa";
import { GiRabbit } from "react-icons/gi";
import toast from "react-hot-toast";
import PetCard from "@/components/ui/PetCard";
import { PetGridSkeleton } from "@/components/ui/PetCardSkeleton";

const speciesIcon = {
  all: <FaPaw size={12} />,
  Dog: <FaDog size={12} />,
  Cat: <FaCat size={12} />,
  Bird: <FaDove size={12} />,
  Rabbit: <GiRabbit size={12} />,
  Others: <FaPaw size={12} />,
};

const speciesList = ["all", "Dog", "Cat", "Bird", "Rabbit", "Others"];

const sortOptions = [
  { value: "newest", label: "Newest first" },
  { value: "fee-low", label: "Fee: low to high" },
  { value: "fee-high", label: "Fee: high to low" },
  { value: "name", label: "Name: A to Z" },
];

function AllPetsContent({ initialSpecies = "all" }) {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [species, setSpecies] = useState(initialSpecies);
  const [sort, setSort] = useState("newest");
  const [error, setError] = useState("");

  const fetchPets = useCallback(
    async (searchTerm, speciesFilter) => {
      setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams();
        if (searchTerm.trim()) params.set("search", searchTerm.trim());
        if (speciesFilter !== "all") params.set("species", speciesFilter);

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/pets?${params.toString()}`
        );

        if (!res.ok) throw new Error("Could not load pets right now.");

        const data = await res.json();
        setPets(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setError("We could not reach the server. Please try again.");
        setPets([]);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // Debounced search + filter.
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchPets(search, species);
    }, 320);
    return () => clearTimeout(timer);
  }, [search, species, fetchPets]);

  const sortedPets = useMemo(() => {
    const list = [...pets];
    switch (sort) {
      case "fee-low":
        return list.sort(
          (a, b) => Number(a.adoptionFee) - Number(b.adoptionFee)
        );
      case "fee-high":
        return list.sort(
          (a, b) => Number(b.adoptionFee) - Number(a.adoptionFee)
        );
      case "name":
        return list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
      default:
        return list;
    }
  }, [pets, sort]);

  const hasFilters = search.trim() !== "" || species !== "all";

  const clearFilters = () => {
    setSearch("");
    setSpecies("all");
    setSort("newest");
    fetchPets("", "all");
  };

  return (
    <div>
      {/* ── Hero band ─────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-orange-100 bg-gradient-to-br from-cream via-orange-50 to-amber-50">
        <div className="pointer-events-none absolute inset-0 bg-dots opacity-30" />
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-orange-200/50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="flex items-center justify-between gap-8">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-orange-600 shadow-sm">
                <FaPaw size={12} /> Find your companion
              </span>

              <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-gray-900 md:text-5xl">
                All <span className="text-gradient">Pets</span>
              </h1>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-500 md:text-base">
                Every pet here is listed by a verified owner and includes
                health, vaccination and location details. Find the one who feels
                like home.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-xl border border-orange-100 bg-white px-3.5 py-2 shadow-sm">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-orange-100 text-orange-500">
                    <MdPets size={15} />
                  </span>
                  <span className="text-xs font-bold text-gray-800">
                    {loading ? "…" : sortedPets.length}+ pets
                  </span>
                  <span className="text-[11px] text-gray-400">available</span>
                </span>

                <span className="inline-flex items-center gap-2 rounded-xl border border-orange-100 bg-white px-3.5 py-2 shadow-sm">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-100 text-emerald-600">
                    <FaPaw size={12} />
                  </span>
                  <span className="text-xs font-bold text-gray-800">
                    5 species
                  </span>
                  <span className="text-[11px] text-gray-400">to meet</span>
                </span>
              </div>
            </div>

            <div className="hidden shrink-0 md:block">
              <div className="relative h-56 w-64 lg:h-64 lg:w-72">
                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-tr from-orange-200/60 to-white/40 blur-xl" />
                <Image
                  src="/all-pets-banner1.png"
                  alt="Adoptable pets"
                  fill
                  sizes="300px"
                  className="relative object-contain object-center drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Search + results ──────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-10 lg:px-8">
        <div className="rounded-3xl border border-orange-100 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            {/* Search */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                fetchPets(search, species);
              }}
              className="relative flex-1"
            >
              <FiSearch
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or breed…"
                className="w-full rounded-2xl border border-gray-200 py-3 pl-11 pr-24 text-sm outline-none transition placeholder:text-gray-300 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-xl bg-orange-500 px-4 py-2 text-xs font-bold text-white transition hover:bg-orange-600"
              >
                Search
              </button>
            </form>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <MdSort size={18} className="text-gray-400" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-xs font-semibold text-gray-600 outline-none transition focus:border-orange-400"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Species chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-4">
            <span className="mr-1 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-400">
              <MdFilterList size={15} /> Species
            </span>
            {speciesList.map((item) => {
              const active = species === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSpecies(item)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold capitalize transition ${
                    active
                      ? "border-orange-500 bg-orange-500 text-white shadow-md shadow-orange-500/20"
                      : "border-gray-200 bg-white text-gray-500 hover:border-orange-300 hover:text-orange-500"
                  }`}
                >
                  <span className={active ? "text-white" : "text-orange-500"}>
                    {speciesIcon[item]}
                  </span>
                  {item === "all" ? "All species" : item}
                </button>
              );
            })}

            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="ml-auto inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1.5 text-[11px] font-bold text-gray-500 transition hover:bg-gray-200"
              >
                <MdClose size={13} /> Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Result meta */}
        <div className="mb-5 mt-7 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-500">
            {loading ? (
              "Finding pets for you…"
            ) : (
              <>
                Showing{" "}
                <span className="font-extrabold text-gray-900">
                  {sortedPets.length}
                </span>{" "}
                {sortedPets.length === 1 ? "pet" : "pets"}
                {species !== "all" && (
                  <>
                    {" "}
                    in <span className="font-semibold text-orange-600">{species}</span>
                  </>
                )}
              </>
            )}
          </p>

          {!loading && sortedPets.length > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-[11px] font-semibold text-green-600">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              Live listings
            </span>
          )}
        </div>

        {/* Content */}
        {loading ? (
          <PetGridSkeleton count={8} />
        ) : error ? (
          <div className="rounded-3xl border border-dashed border-red-200 bg-red-50/50 py-16 text-center">
            <MdRefresh className="mx-auto text-5xl text-red-300" />
            <p className="mt-3 text-lg font-bold text-gray-800">
              Something went wrong
            </p>
            <p className="mt-1 text-sm text-gray-500">{error}</p>
            <button
              type="button"
              onClick={() => {
                toast.loading("Retrying…", { id: "retry-pets" });
                fetchPets(search, species).then(() =>
                  toast.success("Reloaded!", { id: "retry-pets" })
                );
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600"
            >
              <MdRefresh size={16} /> Try again
            </button>
          </div>
        ) : sortedPets.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-orange-200 bg-orange-50/50 py-16 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white text-orange-300 shadow-sm">
              <FaRegSmile size={30} />
            </span>
            <p className="mt-4 text-lg font-bold text-gray-800">
              No pets found
            </p>
            <p className="mx-auto mt-1 max-w-sm text-sm text-gray-500">
              Try a different name or species — new friends are added all the
              time.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-xl border-2 border-orange-300 px-5 py-2.5 text-sm font-bold text-orange-600 transition hover:bg-orange-50"
            >
              <MdRefresh size={16} /> Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sortedPets.map((pet, index) => (
              <div
                key={pet._id}
                className="animate-fade-up"
                style={{ animationDelay: `${(index % 8) * 45}ms` }}
              >
                <PetCard pet={pet} priority={index < 4} />
              </div>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-3xl border border-orange-100 bg-orange-50/60 p-6 sm:flex-row">
          <div>
            <h3 className="text-base font-extrabold text-gray-900">
              Rehoming a pet of your own?
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Create a listing in minutes and reach adopters who are ready to
              commit.
            </p>
          </div>
          <Link
            href="/dashboard/add-pet"
            className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-gray-800"
          >
            List a pet
            <MdArrowForward
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

function AllPetsRoute() {
  const searchParams = useSearchParams();
  const param = searchParams.get("species");
  const initialSpecies =
    param && speciesList.includes(param) ? param : "all";

  // Remount when the query species changes (e.g. quiz links) so filters reset.
  return <AllPetsContent key={initialSpecies} initialSpecies={initialSpecies} />;
}

export default function AllPetsPage() {
  return (
    <Suspense fallback={<AllPetsFallback />}>
      <AllPetsRoute />
    </Suspense>
  );
}

function AllPetsFallback() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-orange-100 bg-gradient-to-br from-cream via-orange-50 to-amber-50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="skeleton h-3 w-36 rounded-full" />
          <div className="skeleton mt-5 h-12 w-64 rounded-2xl" />
          <div className="skeleton mt-4 h-3 w-full max-w-md rounded-full" />
          <div className="skeleton mt-2 h-3 w-3/4 max-w-sm rounded-full" />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-10 lg:px-8">
        <div className="skeleton h-28 rounded-3xl" />
        <div className="mb-5 mt-7 flex items-center justify-between">
          <div className="skeleton h-3 w-40 rounded-full" />
          <div className="skeleton h-6 w-24 rounded-full" />
        </div>
        <PetGridSkeleton count={8} />
      </div>
    </div>
  );
}
