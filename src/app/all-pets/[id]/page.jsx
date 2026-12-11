"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import {
  FaRegCalendar,
  FaSyringe,
  FaUserCircle,
  FaShieldAlt,
  FaVenusMars,
  FaDog,
  FaRegHeart,
  FaHeart,
} from "react-icons/fa";
import {
  MdHealthAndSafety,
  MdPets,
  MdLocationOn,
  MdVerified,
  MdArrowForward,
  MdCheckCircle,
  MdLock,
} from "react-icons/md";
import { BsChevronRight } from "react-icons/bs";
import PetCard from "@/components/ui/PetCard";

const PetDetailsPage = () => {
  const { id } = useParams();
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const [pet, setPet] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [pickupDate, setPickupDate] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [favorite, setFavorite] = useState(false);

  const today = useMemo(() => new Date().toISOString().split("T")[0], []);

  useEffect(() => {
    let cancelled = false;

    const fetchPet = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/pets/${id}`
        );
        if (!res.ok) throw new Error("Pet not found");
        const data = await res.json();
        if (cancelled) return;
        setPet(data);

        // related pets
        if (data?.species) {
          const relRes = await fetch(
            `${process.env.NEXT_PUBLIC_SERVER_URL}/pets?species=${encodeURIComponent(
              data.species
            )}`
          );
          if (relRes.ok) {
            const relData = await relRes.json();
            if (!cancelled && Array.isArray(relData)) {
              setRelated(
                relData.filter((item) => item._id !== data._id).slice(0, 3)
              );
            }
          }
        }
      } catch (error) {
        console.error(error);
        if (!cancelled) setPet(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchPet();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleAdoptRequest = async () => {
    if (!user) {
      toast.error("Please login to send an adoption request.");
      router.push("/login");
      return;
    }
    if (user.email === pet.ownerEmail) {
      toast.error("You cannot adopt your own pet!");
      return;
    }
    if (pet.status === "adopted") {
      toast.error("This pet has already been adopted!");
      return;
    }
    if (!pickupDate) {
      toast.error("Please select a pickup date!");
      return;
    }

    setSubmitting(true);
    try {
      const { data: tokenData } = await authClient.token();
      const requestData = {
        petId: pet._id,
        petName: pet.name,
        petImage: pet.imageUrl,
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        ownerEmail: pet.ownerEmail,
        pickupDate,
        message,
      };

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/requests`,
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            authorization: `Bearer ${tokenData?.token}`,
          },
          body: JSON.stringify(requestData),
        }
      );

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.message || "Could not submit your request.");
      }

      toast.success("Adoption request submitted successfully!");
      setSubmitted(true);
      setPickupDate("");
      setMessage("");
    } catch (error) {
      toast.error(error.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <PetDetailsSkeleton />;
  }

  if (!pet) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-3xl bg-orange-50 text-orange-300">
          <MdPets size={40} />
        </span>
        <h1 className="mt-5 text-2xl font-extrabold text-gray-900">
          Pet not found
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          This listing may have been removed or adopted already.
        </p>
        <Link
          href="/all-pets"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600"
        >
          Browse all pets <MdArrowForward size={16} />
        </Link>
      </div>
    );
  }

  const adopted = pet.status === "adopted";
  const isOwner = Boolean(user?.email) && user.email === pet.ownerEmail;

  const details = [
    {
      icon: <FaRegCalendar />,
      label: "Age",
      value: `${pet.age} ${Number(pet.age) === 1 ? "year" : "years"}`,
    },
    { icon: <FaVenusMars />, label: "Gender", value: pet.gender },
    { icon: <FaDog />, label: "Breed", value: pet.breed },
    { icon: <MdLocationOn />, label: "Location", value: pet.location },
    {
      icon: <MdHealthAndSafety />,
      label: "Health",
      value: pet.healthStatus,
    },
    {
      icon: <FaSyringe />,
      label: "Vaccination",
      value: pet.vaccinationStatus,
    },
  ];

  return (
    <div>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-400"
        >
          <Link href="/" className="transition hover:text-orange-500">
            Home
          </Link>
          <BsChevronRight size={10} />
          <Link href="/all-pets" className="transition hover:text-orange-500">
            All Pets
          </Link>
          <BsChevronRight size={10} />
          <span className="text-gray-700">{pet.name}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* ── Left ────────────────────────────── */}
          <div className="lg:col-span-2">
            <div className="relative h-[300px] overflow-hidden rounded-[2rem] bg-orange-50 shadow-sm sm:h-[420px]">
              <Image
                src={pet.imageUrl}
                alt={`${pet.name}, a ${pet.breed || pet.species} available for adoption`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

              <div className="absolute left-4 top-4 flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide text-white shadow-lg ${
                    adopted ? "bg-red-500" : "bg-green-500"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  {adopted ? "Adopted" : "Available"}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-bold text-gray-700 backdrop-blur">
                  <MdVerified size={12} className="text-emerald-500" /> Verified
                  owner
                </span>
              </div>

              <button
                type="button"
                onClick={() => setFavorite((v) => !v)}
                aria-label="Save this pet"
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-gray-500 shadow-lg backdrop-blur transition hover:scale-105 hover:text-red-400"
              >
                {favorite ? (
                  <FaHeart size={16} className="animate-pop text-red-500" />
                ) : (
                  <FaRegHeart size={16} />
                )}
              </button>

              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
                <div className="text-white">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-orange-200">
                    {pet.species} · {pet.breed}
                  </p>
                  <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">
                    {pet.name}
                  </h1>
                </div>
                <div className="rounded-2xl bg-white/90 px-4 py-2.5 text-right shadow-lg backdrop-blur">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Adoption fee
                  </p>
                  <p className="text-xl font-extrabold text-orange-500">
                    ${pet.adoptionFee}
                  </p>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {details.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-orange-100 bg-orange-50/50 p-3.5"
                >
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    <span className="text-orange-500">{item.icon}</span>
                    {item.label}
                  </div>
                  <p className="mt-1 text-sm font-bold text-gray-800">
                    {item.value || "—"}
                  </p>
                </div>
              ))}
            </div>

            {/* About */}
            <div className="mt-8">
              <h2 className="text-xl font-extrabold text-gray-900">
                About {pet.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {pet.description}
              </p>
            </div>

            {/* Owner */}
            <div className="mt-7 rounded-3xl border border-orange-100 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-orange-400 to-amber-500 text-lg font-extrabold text-white">
                    {pet.ownerEmail?.charAt(0).toUpperCase()}
                  </span>
                  <div>
                    <p className="flex items-center gap-1.5 text-sm font-bold text-gray-900">
                      <FaUserCircle className="text-orange-400" /> Pet owner
                    </p>
                    <p className="text-xs text-gray-500">{pet.ownerEmail}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-green-50 px-3 py-2 text-[11px] font-bold text-green-600">
                  <FaShieldAlt size={12} /> Account verified
                </span>
              </div>
            </div>
          </div>

          {/* ── Right: adoption card ────────────── */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-4">
              <div className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center justify-between">
                  <h2 className="flex items-center gap-2 text-lg font-extrabold text-gray-900">
                    <MdPets className="text-orange-500" /> Adoption request
                  </h2>
                  <span className="rounded-full bg-orange-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-orange-500">
                    Free to apply
                  </span>
                </div>

                {adopted ? (
                  <div className="mt-5 rounded-2xl border border-red-100 bg-red-50 p-5 text-center">
                    <MdCheckCircle
                      size={30}
                      className="mx-auto text-red-400"
                    />
                    <p className="mt-2 text-sm font-bold text-red-600">
                      {pet.name} has already found a home
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Explore other pets waiting for their family.
                    </p>
                    <Link
                      href="/all-pets"
                      className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-orange-600"
                    >
                      Browse pets <MdArrowForward size={14} />
                    </Link>
                  </div>
                ) : isOwner ? (
                  <div className="mt-5 rounded-2xl border border-orange-100 bg-orange-50 p-5 text-center">
                    <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-white text-orange-500 shadow-sm">
                      <FaUserCircle size={26} />
                    </span>
                    <p className="mt-3 text-sm font-extrabold text-gray-800">
                      This is your listing
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-gray-500">
                      You cannot adopt your own pet. Review adoption requests or
                      update the details from your dashboard.
                    </p>
                    <div className="mt-4 flex flex-col gap-2">
                      <Link
                        href="/dashboard/my-listings"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-orange-600"
                      >
                        Manage listing <MdArrowForward size={14} />
                      </Link>
                      <Link
                        href="/dashboard"
                        className="inline-flex items-center justify-center rounded-xl border border-orange-200 bg-white px-4 py-2.5 text-xs font-bold text-orange-600 transition hover:bg-orange-50"
                      >
                        Go to dashboard
                      </Link>
                    </div>
                  </div>
                ) : submitted ? (
                  <div className="mt-5 animate-fade-up rounded-2xl border border-green-100 bg-green-50 p-5 text-center">
                    <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-green-100 text-green-600">
                      <MdCheckCircle size={26} />
                    </span>
                    <p className="mt-3 text-sm font-extrabold text-green-700">
                      Request sent!
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-gray-500">
                      The owner will review your request. Track the status
                      anytime in My Requests.
                    </p>
                    <Link
                      href="/my-requests"
                      className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-green-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-green-700"
                    >
                      Track my request <MdArrowForward size={14} />
                    </Link>
                  </div>
                ) : (
                  <div className="mt-5 space-y-3">
                    <div>
                      <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        Pet name
                      </label>
                      <input
                        value={pet.name}
                        readOnly
                        className="w-full cursor-not-allowed rounded-xl border border-gray-100 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-600"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        Your name
                      </label>
                      <input
                        value={user?.name || "Please login first"}
                        readOnly
                        className="w-full cursor-not-allowed rounded-xl border border-gray-100 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-600"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        Your email
                      </label>
                      <input
                        value={user?.email || "Please login first"}
                        readOnly
                        className="w-full cursor-not-allowed rounded-xl border border-gray-100 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-600"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        Pickup date <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="date"
                        min={today}
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        Message{" "}
                        <span className="font-normal normal-case text-gray-400">
                          (optional)
                        </span>
                      </label>
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={`Tell ${pet.ownerEmail?.split("@")[0]} why you would be a great match…`}
                        rows={3}
                        className="w-full resize-none rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none transition placeholder:text-gray-300 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleAdoptRequest}
                      disabled={submitting}
                      className="shine flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                          Submitting…
                        </>
                      ) : (
                        <>
                          <MdPets size={17} /> Adopt {pet.name}
                        </>
                      )}
                    </button>

                    <p className="flex items-center justify-center gap-1 text-center text-[11px] text-gray-400">
                      <FaShieldAlt className="text-green-400" />
                      Your information is safe and secure
                    </p>

                    {!user && (
                      <p className="text-center text-[11px] text-gray-400">
                        You need to{" "}
                        <Link
                          href="/login"
                          className="font-semibold text-orange-500 underline"
                        >
                          login
                        </Link>{" "}
                        to submit a request.
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Trust mini card */}
              <div className="rounded-3xl border border-orange-100 bg-orange-50/70 p-5">
                <p className="flex items-center gap-1.5 text-xs font-bold text-gray-800">
                  <MdLock size={14} className="text-orange-500" /> Adopt
                  responsibly
                </p>
                <ul className="mt-2.5 space-y-1.5 text-[11px] leading-relaxed text-gray-500">
                  <li>• Make sure you can commit for the pet&apos;s lifetime.</li>
                  <li>• Arrange a meet-and-greet before the handover.</li>
                  <li>• Keep vaccination and vet records up to date.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16">
            <div className="mb-5 flex items-end justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-orange-500">
                  You might also love
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-gray-900">
                  {pet.species === "Others"
                    ? "More pets looking for a home"
                    : `More ${pet.species?.toLowerCase()}s looking for a home`}
                </h2>
              </div>
              <Link
                href="/all-pets"
                className="hidden items-center gap-1 text-sm font-bold text-orange-500 transition hover:text-orange-600 sm:inline-flex"
              >
                View all <MdArrowForward size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <PetCard key={item._id} pet={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

function PetDetailsSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="skeleton mb-6 h-3 w-52 rounded-full" />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="skeleton h-[300px] w-full rounded-[2rem] sm:h-[420px]" />
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skeleton h-16 rounded-2xl" />
            ))}
          </div>
          <div className="mt-8 space-y-2">
            <div className="skeleton h-5 w-40 rounded-full" />
            <div className="skeleton h-3 w-full rounded-full" />
            <div className="skeleton h-3 w-5/6 rounded-full" />
            <div className="skeleton h-3 w-2/3 rounded-full" />
          </div>
        </div>
        <div className="skeleton h-[440px] rounded-3xl" />
      </div>
    </div>
  );
}

export default PetDetailsPage;
