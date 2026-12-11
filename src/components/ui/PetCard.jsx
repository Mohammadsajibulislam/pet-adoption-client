"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { LuMapPin } from "react-icons/lu";
import { FaDog, FaCat, FaDove, FaPaw, FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import { GiRabbit } from "react-icons/gi";
import { FaRegCalendar } from "react-icons/fa";
import { BsGenderAmbiguous } from "react-icons/bs";

const speciesIcon = {
  Dog: <FaDog size={12} />,
  Cat: <FaCat size={12} />,
  Bird: <FaDove size={12} />,
  Rabbit: <GiRabbit size={12} />,
};

export default function PetCard({ pet, priority = false }) {
  const [favorite, setFavorite] = useState(false);
  const [imgError, setImgError] = useState(false);

  const adopted = pet.status === "adopted";

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-200 hover:shadow-soft">
      <Link
        href={`/all-pets/${pet._id}`}
        className="relative block aspect-[4/3] overflow-hidden bg-orange-50"
        aria-label={`View ${pet.name}`}
      >
        {!imgError && pet.imageUrl ? (
          <Image
            src={pet.imageUrl}
            alt={`${pet.name}, a ${pet.breed || pet.species} available for adoption`}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            onError={() => setImgError(true)}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-orange-100 via-orange-50 to-amber-100">
            <span className="text-5xl text-orange-300">
              {speciesIcon[pet.species] || <FaPaw size={44} />}
            </span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-70" />

        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-gray-700 shadow-sm backdrop-blur">
          <span className="text-orange-500">
            {speciesIcon[pet.species] || <FaPaw size={12} />}
          </span>
          {pet.species}
        </span>

        {adopted && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-900/45 backdrop-blur-[1px]">
            <span className="rounded-full bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide text-red-500 shadow-lg">
              Adopted
            </span>
          </div>
        )}
      </Link>

      <button
        type="button"
        onClick={() => setFavorite((v) => !v)}
        aria-label={favorite ? "Remove from favourites" : "Save to favourites"}
        aria-pressed={favorite}
        className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-gray-400 shadow-md backdrop-blur transition hover:scale-105 hover:text-red-400 active:scale-95"
      >
        {favorite ? (
          <FaHeart size={15} className="animate-pop text-red-500" />
        ) : (
          <FaRegHeart size={15} />
        )}
      </button>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-base font-extrabold text-gray-900">
              {pet.name}
            </h3>
            <p className="truncate text-xs text-gray-400">{pet.breed}</p>
          </div>
          <p className="shrink-0 text-sm font-extrabold text-orange-500">
            ${pet.adoptionFee}
          </p>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-gray-400">
          {pet.age != null && (
            <span className="inline-flex items-center gap-1">
              <FaRegCalendar size={10} /> {pet.age} yr
            </span>
          )}
          {pet.gender && (
            <span className="inline-flex items-center gap-1">
              <BsGenderAmbiguous size={11} /> {pet.gender}
            </span>
          )}
          {pet.location && (
            <span className="inline-flex items-center gap-1">
              <LuMapPin size={10} /> {pet.location}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-3">
          <span
            className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
              adopted ? "text-red-500" : "text-green-600"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                adopted ? "bg-red-500" : "bg-green-500"
              }`}
            />
            {adopted ? "Found a home" : "Available now"}
          </span>

          <Link
            href={`/all-pets/${pet._id}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-orange-500 transition hover:gap-2 hover:text-orange-600"
          >
            View
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
