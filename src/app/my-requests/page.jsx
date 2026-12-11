"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import Link from "next/link";
import {
  MdVisibility,
  MdPets,
  MdClose,
  MdArrowForward,
  MdFilterList,
} from "react-icons/md";
import {
  FaTimes,
  FaCheck,
  FaRegClock,
  FaPaw,
  FaRegCalendarAlt,
} from "react-icons/fa";
import { BsXCircle } from "react-icons/bs";

const filters = ["all", "pending", "approved", "rejected"];

const statusConfig = {
  pending: {
    label: "Pending",
    className: "bg-amber-100 text-amber-600",
    icon: <FaRegClock size={10} />,
  },
  approved: {
    label: "Approved",
    className: "bg-green-100 text-green-600",
    icon: <FaCheck size={10} />,
  },
  rejected: {
    label: "Rejected",
    className: "bg-red-100 text-red-500",
    icon: <FaTimes size={10} />,
  },
};

export default function MyRequestsPage() {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const router = useRouter();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    if (!isPending && !user) {
      router.push("/login");
    }
  }, [user, isPending, router]);

  const fetchRequests = useCallback(async () => {
    if (!user) return;
    try {
      const { data: tokenData } = await authClient.token();
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/requests/user/${user.id}`,
        { headers: { authorization: `Bearer ${tokenData?.token}` } }
      );
      if (!res.ok) throw new Error("Failed to load requests");
      const data = await res.json();
      setRequests(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      toast.error("Could not load your requests.");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (!user) return;
    const timer = setTimeout(() => fetchRequests(), 0);
    return () => clearTimeout(timer);
  }, [user, fetchRequests]);

  const handleCancel = async () => {
    if (!cancellingId) return;
    setCancelling(true);
    try {
      const { data: tokenData } = await authClient.token();
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/requests/${cancellingId}`,
        {
          method: "DELETE",
          headers: { authorization: `Bearer ${tokenData?.token}` },
        }
      );
      if (!res.ok) throw new Error("Failed to cancel");
      toast.success("Request cancelled successfully!");
      setShowCancelModal(false);
      setCancellingId(null);
      fetchRequests();
    } catch (error) {
      toast.error("Something went wrong.");
    } finally {
      setCancelling(false);
    }
  };

  const counts = useMemo(
    () => ({
      pending: requests.filter((r) => r.status === "pending").length,
      approved: requests.filter((r) => r.status === "approved").length,
      rejected: requests.filter((r) => r.status === "rejected").length,
    }),
    [requests]
  );

  const filtered = useMemo(() => {
    if (statusFilter === "all") return requests;
    return requests.filter((r) => r.status === statusFilter);
  }, [requests, statusFilter]);

  if (!isPending && !user) return null;

  if (isPending || loading) {
    return <RequestsSkeleton />;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-orange-500">
            <MdPets size={14} /> Adoption tracker
          </span>
          <h1 className="mt-1.5 text-3xl font-extrabold text-gray-900">
            My Requests
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Follow every adoption request from pending to home.
          </p>
        </div>
        <Link
          href="/all-pets"
          className="group inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-white px-4 py-2.5 text-sm font-bold text-orange-600 transition hover:bg-orange-50"
        >
          Browse pets
          <MdArrowForward
            size={15}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-3 gap-3">
        {[
          {
            label: "Pending",
            value: counts.pending,
            icon: <FaRegClock size={16} />,
            tone: "border-amber-100 bg-amber-50 text-amber-600",
          },
          {
            label: "Approved",
            value: counts.approved,
            icon: <FaCheck size={14} />,
            tone: "border-green-100 bg-green-50 text-green-600",
          },
          {
            label: "Rejected",
            value: counts.rejected,
            icon: <FaTimes size={14} />,
            tone: "border-red-100 bg-red-50 text-red-500",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`rounded-2xl border p-4 ${stat.tone}`}
          >
            <div className="flex items-center justify-between">
              <p className="text-2xl font-extrabold">{stat.value}</p>
              <span className="opacity-70">{stat.icon}</span>
            </div>
            <p className="mt-0.5 text-[11px] font-medium opacity-70">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Filters */}
      {requests.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-gray-400">
            <MdFilterList size={14} /> Filter
          </span>
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setStatusFilter(filter)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-bold capitalize transition ${
                statusFilter === filter
                  ? "border-orange-500 bg-orange-500 text-white"
                  : "border-gray-200 bg-white text-gray-500 hover:border-orange-300 hover:text-orange-500"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      )}

      {/* List */}
      {requests.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-orange-200 bg-orange-50/50 py-20 text-center">
          <span className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-white text-orange-300 shadow-sm">
            <FaPaw size={34} />
          </span>
          <p className="mt-4 text-xl font-bold text-gray-800">
            No requests yet
          </p>
          <p className="mx-auto mt-1 max-w-sm text-sm text-gray-500">
            Browse the pets and send your first adoption request — it only takes
            a minute.
          </p>
          <Link
            href="/all-pets"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-600"
          >
            Browse pets <MdArrowForward size={15} />
          </Link>
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-gray-200 py-14 text-center">
          <MdPets className="mx-auto text-4xl text-gray-200" />
          <p className="mt-3 text-sm font-semibold text-gray-600">
            No {statusFilter} requests
          </p>
          <button
            onClick={() => setStatusFilter("all")}
            className="mt-3 text-xs font-bold text-orange-500 hover:underline"
          >
            Show all requests
          </button>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {filtered.map((req) => {
            const status = statusConfig[req.status] || statusConfig.pending;
            return (
              <div
                key={req._id}
                className="group flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 transition hover:border-orange-100 hover:shadow-sm sm:flex-row sm:items-center"
              >
                <RequestThumb src={req.petImage} alt={req.petName} />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-extrabold text-gray-900">
                      {req.petName}
                    </h3>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ${status.className}`}
                    >
                      {status.icon} {status.label}
                    </span>
                  </div>

                  <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-gray-400">
                    <span className="inline-flex items-center gap-1">
                      <FaRegCalendarAlt size={10} />
                      Requested{" "}
                      {new Date(req.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <FaCheck size={9} className="text-green-500" />
                      Pickup{" "}
                      {new Date(req.pickupDate).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link href={`/all-pets/${req.petId}`}>
                    <button className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-[11px] font-bold text-gray-600 transition hover:bg-gray-50">
                      <MdVisibility size={13} /> View
                    </button>
                  </Link>
                  {req.status === "pending" && (
                    <button
                      onClick={() => {
                        setCancellingId(req._id);
                        setShowCancelModal(true);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-[11px] font-bold text-red-500 transition hover:bg-red-50"
                    >
                      <BsXCircle size={12} /> Cancel
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Cancel modal */}
      {showCancelModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 px-4 backdrop-blur-sm"
          onClick={() => setShowCancelModal(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-pop w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-red-100 text-red-500">
                <BsXCircle size={22} />
              </span>
              <button
                onClick={() => setShowCancelModal(false)}
                className="grid h-8 w-8 place-items-center rounded-lg text-gray-400 transition hover:bg-gray-100"
                aria-label="Close"
              >
                <MdClose size={18} />
              </button>
            </div>
            <h2 className="mt-4 text-lg font-extrabold text-gray-900">
              Cancel this request?
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
              The owner will no longer see your application. You can send a new
              request later if the pet is still available.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
              >
                Keep it
              </button>
              <button
                onClick={handleCancel}
                disabled={cancelling}
                className="flex-1 rounded-xl bg-red-500 py-2.5 text-sm font-bold text-white transition hover:bg-red-600 disabled:opacity-60"
              >
                {cancelling ? "Cancelling…" : "Yes, cancel"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function RequestThumb({ src, alt }) {
  const [error, setError] = useState(false);

  if (!src || error) {
    return (
      <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-orange-50 text-orange-300">
        <MdPets size={22} />
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={64}
      height={64}
      onError={() => setError(true)}
      className="h-16 w-16 shrink-0 rounded-xl object-cover ring-1 ring-gray-100"
    />
  );
}

function RequestsSkeleton() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="skeleton h-8 w-52 rounded-full" />
      <div className="mt-2 skeleton h-3 w-72 rounded-full" />
      <div className="mt-6 grid grid-cols-3 gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="skeleton h-24 rounded-2xl" />
        ))}
      </div>
      <div className="mt-6 space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="skeleton h-24 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
