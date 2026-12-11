"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import {
  MdEdit,
  MdDelete,
  MdVisibility,
  MdPets,
  MdClose,
  MdFilterList,
} from "react-icons/md";
import { FaCheck, FaTimes, FaPlus, FaPaw } from "react-icons/fa";
import { BsBarChartFill } from "react-icons/bs";

const speciesList = ["Dog", "Cat", "Bird", "Rabbit", "Others"];
const genderList = ["Male", "Female"];
const healthList = ["Excellent", "Good", "Fair"];
const vaccinationList = [
  "Fully Vaccinated",
  "Partially Vaccinated",
  "Not Vaccinated",
];

const inputClass =
  "w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100";

const statusFilters = ["all", "available", "adopted"];

export default function MyListingsPage() {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");

  const [selectedPet, setSelectedPet] = useState(null);
  const [requests, setRequests] = useState([]);
  const [requestsLoading, setRequestsLoading] = useState(false);
  const [showRequestsModal, setShowRequestsModal] = useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [deletingPet, setDeletingPet] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [editingPet, setEditingPet] = useState(null);
  const [editLoading, setEditLoading] = useState(false);

  const fetchMyPets = useCallback(async () => {
    if (!user) return;
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/pets/owner/${user.email}`
      );
      if (!res.ok) throw new Error("Failed to load listings");
      const data = await res.json();
      setPets(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      toast.error("Could not load your listings.");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (!user) return;
    const timer = setTimeout(() => fetchMyPets(), 0);
    return () => clearTimeout(timer);
  }, [user, fetchMyPets]);

  const fetchRequests = async (petId) => {
    setRequestsLoading(true);
    try {
      const { data: tokenData } = await authClient.token();
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/requests/pet/${petId}`,
        {
          headers: { authorization: `Bearer ${tokenData?.token}` },
        }
      );
      if (!res.ok) throw new Error("Failed to load requests");
      const data = await res.json();
      setRequests(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      toast.error("Could not load requests.");
    } finally {
      setRequestsLoading(false);
    }
  };

  const handleOpenRequests = (pet) => {
    setSelectedPet(pet);
    setShowRequestsModal(true);
    fetchRequests(pet._id);
  };

  const handleApprove = async (requestId, petId) => {
    try {
      const { data: tokenData } = await authClient.token();
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/requests/${requestId}/approve`,
        {
          method: "PATCH",
          headers: {
            "content-type": "application/json",
            authorization: `Bearer ${tokenData?.token}`,
          },
          body: JSON.stringify({ petId }),
        }
      );
      if (!res.ok) throw new Error("Approve failed");
      toast.success("Request approved! The pet is now marked adopted.");
      fetchRequests(petId);
      fetchMyPets();
    } catch (error) {
      toast.error("Something went wrong.");
    }
  };

  const handleReject = async (requestId, petId) => {
    try {
      const { data: tokenData } = await authClient.token();
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/requests/${requestId}/reject`,
        {
          method: "PATCH",
          headers: {
            "content-type": "application/json",
            authorization: `Bearer ${tokenData?.token}`,
          },
        }
      );
      if (!res.ok) throw new Error("Reject failed");
      toast.success("Request rejected.");
      fetchRequests(petId);
    } catch (error) {
      toast.error("Something went wrong.");
    }
  };

  const handleDelete = async () => {
    if (!deletingPet) return;
    setDeleting(true);
    try {
      const { data: tokenData } = await authClient.token();
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/pets/${deletingPet._id}`,
        {
          method: "DELETE",
          headers: { authorization: `Bearer ${tokenData?.token}` },
        }
      );
      if (!res.ok) throw new Error("Delete failed");
      toast.success("Pet deleted successfully!");
      setShowDeleteModal(false);
      setDeletingPet(null);
      fetchMyPets();
    } catch (error) {
      toast.error("Something went wrong.");
    } finally {
      setDeleting(false);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setEditLoading(true);
    const formData = new FormData(e.currentTarget);
    const updatedData = Object.fromEntries(formData.entries());
    try {
      const { data: tokenData } = await authClient.token();
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/pets/${editingPet._id}`,
        {
          method: "PATCH",
          headers: {
            "content-type": "application/json",
            authorization: `Bearer ${tokenData?.token}`,
          },
          body: JSON.stringify(updatedData),
        }
      );
      if (!res.ok) throw new Error("Update failed");
      toast.success("Pet updated successfully!");
      setShowEditModal(false);
      setEditingPet(null);
      fetchMyPets();
    } catch (error) {
      toast.error("Something went wrong.");
    } finally {
      setEditLoading(false);
    }
  };

  const totalListings = pets.length;
  const available = useMemo(
    () => pets.filter((p) => p.status === "available").length,
    [pets]
  );
  const adopted = useMemo(
    () => pets.filter((p) => p.status === "adopted").length,
    [pets]
  );

  const filteredPets = useMemo(() => {
    if (statusFilter === "all") return pets;
    return pets.filter((p) => p.status === statusFilter);
  }, [pets, statusFilter]);

  if (!isPending && !user) return null;

  if (loading) {
    return <ListingsSkeleton />;
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">My Listings</h1>
          <p className="mt-0.5 text-sm text-gray-500">
            Manage your pets, requests and adoption status.
          </p>
        </div>
        <Link
          href="/dashboard/add-pet"
          className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-orange-600"
        >
          <FaPlus size={12} /> Add Pet
        </Link>
      </div>

      {/* Stats */}
      <div className="mt-5 grid grid-cols-3 gap-3">
        {[
          {
            label: "Total listings",
            value: totalListings,
            icon: <MdPets size={16} />,
            tone: "border-orange-100 bg-orange-50 text-orange-600",
          },
          {
            label: "Available",
            value: available,
            icon: <FaCheck size={13} />,
            tone: "border-green-100 bg-green-50 text-green-600",
          },
          {
            label: "Adopted",
            value: adopted,
            icon: <FaPaw size={14} />,
            tone: "border-rose-100 bg-rose-50 text-rose-500",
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

      {/* Filter */}
      {pets.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-gray-400">
            <MdFilterList size={14} /> Status
          </span>
          {statusFilters.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-bold capitalize transition ${
                statusFilter === status
                  ? "border-orange-500 bg-orange-500 text-white"
                  : "border-gray-200 bg-white text-gray-500 hover:border-orange-300 hover:text-orange-500"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      )}

      {/* Empty */}
      {pets.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-orange-200 bg-orange-50/50 py-16 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white text-orange-300 shadow-sm">
            <MdPets size={32} />
          </span>
          <p className="mt-4 text-lg font-bold text-gray-800">
            No listings yet
          </p>
          <p className="mx-auto mt-1 max-w-xs text-sm text-gray-500">
            Add your first pet and start receiving adoption requests.
          </p>
          <Link
            href="/dashboard/add-pet"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            <FaPlus size={12} /> Add your first pet
          </Link>
        </div>
      ) : filteredPets.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-gray-200 py-14 text-center">
          <MdPets className="mx-auto text-4xl text-gray-200" />
          <p className="mt-3 text-sm font-semibold text-gray-600">
            No {statusFilter} listings
          </p>
          <button
            onClick={() => setStatusFilter("all")}
            className="mt-3 text-xs font-bold text-orange-500 hover:underline"
          >
            Show all listings
          </button>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {filteredPets.map((pet) => (
            <div
              key={pet._id}
              className="group flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-3 transition hover:border-orange-100 hover:shadow-sm sm:flex-row sm:items-center sm:p-4"
            >
              <PetThumb src={pet.imageUrl} alt={pet.name} />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-extrabold text-gray-900">
                    {pet.name}
                  </h3>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      pet.status === "adopted"
                        ? "bg-rose-100 text-rose-500"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    <span
                      className={`h-1 w-1 rounded-full ${
                        pet.status === "adopted"
                          ? "bg-rose-500"
                          : "bg-green-500"
                      }`}
                    />
                    {pet.status === "adopted" ? "Adopted" : "Available"}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-gray-400">
                  {pet.species} · {pet.breed} · {pet.location}
                </p>
                <p className="mt-1 text-sm font-extrabold text-orange-500">
                  ${pet.adoptionFee}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleOpenRequests(pet)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-orange-200 bg-orange-50 px-3 py-1.5 text-[11px] font-bold text-orange-600 transition hover:bg-orange-100"
                >
                  <BsBarChartFill size={11} /> Requests
                </button>
                <button
                  onClick={() => {
                    setEditingPet(pet);
                    setShowEditModal(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-[11px] font-bold text-gray-600 transition hover:bg-gray-50"
                >
                  <MdEdit size={13} /> Edit
                </button>
                <Link href={`/all-pets/${pet._id}`}>
                  <button className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-[11px] font-bold text-gray-600 transition hover:bg-gray-50">
                    <MdVisibility size={13} /> View
                  </button>
                </Link>
                <button
                  onClick={() => {
                    setDeletingPet(pet);
                    setShowDeleteModal(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-[11px] font-bold text-red-500 transition hover:bg-red-50"
                >
                  <MdDelete size={13} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Requests modal ─────────────────────── */}
      {showRequestsModal && selectedPet && (
        <Modal onClose={() => setShowRequestsModal(false)}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <PetThumb src={selectedPet.imageUrl} alt={selectedPet.name} size="md" />
              <div>
                <h2 className="text-lg font-extrabold text-gray-900">
                  Requests for {selectedPet.name}
                </h2>
                <p className="text-xs text-gray-400">
                  {requests.length} applicant{requests.length === 1 ? "" : "s"}
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowRequestsModal(false)}
              className="grid h-8 w-8 place-items-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
              aria-label="Close"
            >
              <MdClose size={18} />
            </button>
          </div>

          <div className="mt-5">
            {requestsLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="skeleton h-24 rounded-xl" />
                ))}
              </div>
            ) : requests.length === 0 ? (
              <div className="rounded-xl border border-dashed border-gray-200 py-12 text-center">
                <MdPets className="mx-auto text-3xl text-gray-200" />
                <p className="mt-2 text-sm font-semibold text-gray-500">
                  No requests yet
                </p>
                <p className="mt-0.5 text-xs text-gray-400">
                  Share your listing to attract adopters.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {requests.map((req) => (
                  <div
                    key={req._id}
                    className="rounded-xl border border-gray-100 p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-orange-400 to-amber-500 text-[10px] font-extrabold text-white">
                          {req.userName?.charAt(0).toUpperCase() || "U"}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-gray-900">
                            {req.userName}
                          </p>
                          <p className="truncate text-xs text-gray-500">
                            {req.userEmail}
                          </p>
                          <p className="mt-1 text-[11px] text-gray-400">
                            Pickup:{" "}
                            {new Date(req.pickupDate).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              }
                            )}
                          </p>
                          {req.message && (
                            <p className="mt-1.5 rounded-lg bg-gray-50 px-3 py-2 text-[11px] italic text-gray-500">
                              &ldquo;{req.message}&rdquo;
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-bold capitalize ${
                            req.status === "approved"
                              ? "bg-green-100 text-green-600"
                              : req.status === "rejected"
                              ? "bg-red-100 text-red-500"
                              : "bg-amber-100 text-amber-600"
                          }`}
                        >
                          {req.status}
                        </span>

                        {req.status === "pending" && (
                          <div className="flex gap-1.5">
                            <button
                              onClick={() =>
                                handleApprove(req._id, selectedPet._id)
                              }
                              className="inline-flex items-center gap-1 rounded-lg bg-green-500 px-2.5 py-1.5 text-[10px] font-bold text-white transition hover:bg-green-600"
                            >
                              <FaCheck size={8} /> Approve
                            </button>
                            <button
                              onClick={() =>
                                handleReject(req._id, selectedPet._id)
                              }
                              className="inline-flex items-center gap-1 rounded-lg bg-red-500 px-2.5 py-1.5 text-[10px] font-bold text-white transition hover:bg-red-600"
                            >
                              <FaTimes size={8} /> Reject
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Modal>
      )}

      {/* ── Delete modal ───────────────────────── */}
      {showDeleteModal && deletingPet && (
        <Modal onClose={() => setShowDeleteModal(false)} maxWidth="max-w-sm">
          <div className="text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-red-100 text-red-500">
              <MdDelete size={26} />
            </span>
            <h2 className="mt-4 text-xl font-extrabold text-gray-900">
              Delete listing?
            </h2>
            <p className="mt-1.5 text-sm text-gray-500">
              <strong className="text-gray-700">{deletingPet.name}</strong> will
              be permanently removed. This cannot be undone.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 rounded-xl bg-red-500 py-2.5 text-sm font-bold text-white transition hover:bg-red-600 disabled:opacity-60"
              >
                {deleting ? "Deleting…" : "Delete"}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* ── Edit modal ─────────────────────────── */}
      {showEditModal && editingPet && (
        <Modal
          onClose={() => setShowEditModal(false)}
          maxWidth="max-w-2xl"
          scroll
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-extrabold text-gray-900">
              Edit {editingPet.name}
            </h2>
            <button
              onClick={() => setShowEditModal(false)}
              className="grid h-8 w-8 place-items-center rounded-lg text-gray-400 transition hover:bg-gray-100"
              aria-label="Close"
            >
              <MdClose size={18} />
            </button>
          </div>

          <form onSubmit={handleEditSubmit} className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Pet name">
                <input
                  name="name"
                  defaultValue={editingPet.name}
                  required
                  className={inputClass}
                />
              </Field>
              <Field label="Species">
                <select
                  name="species"
                  defaultValue={editingPet.species}
                  className={inputClass}
                >
                  {speciesList.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </Field>
              <Field label="Breed">
                <input
                  name="breed"
                  defaultValue={editingPet.breed}
                  required
                  className={inputClass}
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Age (years)">
                <input
                  name="age"
                  type="number"
                  min="0"
                  defaultValue={editingPet.age}
                  required
                  className={inputClass}
                />
              </Field>
              <Field label="Gender">
                <select
                  name="gender"
                  defaultValue={editingPet.gender}
                  className={inputClass}
                >
                  {genderList.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </Field>
              <Field label="Adoption fee ($)">
                <input
                  name="adoptionFee"
                  type="number"
                  min="0"
                  defaultValue={editingPet.adoptionFee}
                  required
                  className={inputClass}
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Health status">
                <select
                  name="healthStatus"
                  defaultValue={editingPet.healthStatus}
                  className={inputClass}
                >
                  {healthList.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </Field>
              <Field label="Vaccination">
                <select
                  name="vaccinationStatus"
                  defaultValue={editingPet.vaccinationStatus}
                  className={inputClass}
                >
                  {vaccinationList.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Location">
              <input
                name="location"
                defaultValue={editingPet.location}
                required
                className={inputClass}
              />
            </Field>

            <Field label="Image URL">
              <input
                name="imageUrl"
                type="url"
                defaultValue={editingPet.imageUrl}
                required
                className={inputClass}
              />
            </Field>

            <Field label="Description">
              <textarea
                name="description"
                defaultValue={editingPet.description}
                rows={3}
                required
                className={`${inputClass} resize-none`}
              />
            </Field>

            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={editLoading}
                className="flex-1 rounded-xl bg-orange-500 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600 disabled:opacity-60"
              >
                {editLoading ? "Saving…" : "Save changes"}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

function Modal({ children, onClose, maxWidth = "max-w-xl", scroll = false }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 px-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`animate-pop w-full ${maxWidth} rounded-3xl bg-white p-5 shadow-2xl sm:p-6 ${
          scroll ? "max-h-[90vh] overflow-y-auto" : "max-h-[85vh] overflow-y-auto"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold text-gray-600">
        {label}
      </span>
      {children}
    </label>
  );
}

function PetThumb({ src, alt, size = "sm" }) {
  const [error, setError] = useState(false);
  const cls = size === "md" ? "h-12 w-12" : "h-16 w-16";

  if (!src || error) {
    return (
      <span
        className={`${cls} grid shrink-0 place-items-center rounded-xl bg-orange-50 text-orange-300`}
      >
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
      className={`${cls} shrink-0 rounded-xl object-cover ring-1 ring-gray-100`}
    />
  );
}

function ListingsSkeleton() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="skeleton h-6 w-40 rounded-full" />
          <div className="skeleton h-3 w-56 rounded-full" />
        </div>
        <div className="skeleton h-10 w-28 rounded-xl" />
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="skeleton h-24 rounded-2xl" />
        ))}
      </div>
      <div className="mt-6 space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="skeleton h-24 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
