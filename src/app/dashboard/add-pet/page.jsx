"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import {
  MdPets,
  MdLock,
  MdCheckCircle,
  MdImage,
  MdArrowForward,
} from "react-icons/md";
import {
  FaLightbulb,
  FaPaw,
  FaHeart,
  FaShieldAlt,
  FaDog,
} from "react-icons/fa";

const speciesList = ["Dog", "Cat", "Bird", "Rabbit", "Others"];
const genderList = ["Male", "Female"];
const healthList = ["Excellent", "Good", "Fair"];
const vaccinationList = [
  "Fully Vaccinated",
  "Partially Vaccinated",
  "Not Vaccinated",
];

const inputClass =
  "w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition placeholder:text-gray-300 focus:border-orange-400 focus:ring-2 focus:ring-orange-100";

const labelClass = "mb-1.5 block text-xs font-bold text-gray-600";

export default function AddPetPage() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState({
    name: "",
    species: "",
    breed: "",
    adoptionFee: "",
    location: "",
    imageUrl: "",
  });

  const updatePreview = (event) => {
    const { name, value } = event.target;
    setPreview((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const petData = Object.fromEntries(formData.entries());
    petData.ownerEmail = user?.email;
    petData.adoptionFee = Number(petData.adoptionFee);
    petData.age = Number(petData.age);

    try {
      const { data: tokenData } = await authClient.token();

      if (!tokenData?.token) {
        toast.error("Authentication failed. Please login again.");
        setLoading(false);
        return;
      }

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/pets`,
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            authorization: `Bearer ${tokenData.token}`,
          },
          body: JSON.stringify(petData),
        }
      );

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.message || `Server error: ${res.status}`);
      }

      if (data.id) {
        toast.success("Pet added successfully! 🐾");
        router.push("/dashboard/my-listings");
      } else {
        toast.error("Failed to add pet. Please try again.");
      }
    } catch (error) {
      console.error("Add pet error:", error);
      toast.error(error?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-100 text-orange-500">
          <MdPets size={24} />
        </span>
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">
            Add a new pet
          </h1>
          <p className="mt-0.5 text-sm text-gray-500">
            Fill in the details below to create an adoption listing.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        {/* Form */}
        <div className="rounded-2xl border border-gray-100 p-5 sm:p-6">
          <form onSubmit={onSubmit} className="space-y-6">
            {/* Basic */}
            <FormSection
              title="Basic information"
              icon={<FaDog size={13} />}
              description="The essentials adopters see first."
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Pet name" required>
                  <input
                    name="name"
                    required
                    onChange={updatePreview}
                    placeholder="e.g. Milo"
                    className={inputClass}
                  />
                </Field>
                <Field label="Species" required>
                  <select
                    name="species"
                    required
                    onChange={updatePreview}
                    defaultValue=""
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Select species
                    </option>
                    {speciesList.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Breed" required>
                  <input
                    name="breed"
                    required
                    onChange={updatePreview}
                    placeholder="e.g. Golden Retriever"
                    className={inputClass}
                  />
                </Field>
                <Field label="Age (years)" required>
                  <input
                    name="age"
                    type="number"
                    min="0"
                    step="1"
                    required
                    placeholder="e.g. 2"
                    className={inputClass}
                  />
                </Field>
                <Field label="Gender" required>
                  <select
                    name="gender"
                    required
                    defaultValue=""
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Select gender
                    </option>
                    {genderList.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Location" required>
                  <input
                    name="location"
                    required
                    onChange={updatePreview}
                    placeholder="e.g. Chittagong, Bangladesh"
                    className={inputClass}
                  />
                </Field>
              </div>
            </FormSection>

            {/* Health */}
            <FormSection
              title="Health & care"
              icon={<FaShieldAlt size={12} />}
              description="Transparency helps adopters decide with confidence."
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Health status" required>
                  <select
                    name="healthStatus"
                    required
                    defaultValue=""
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Select health status
                    </option>
                    {healthList.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Vaccination status" required>
                  <select
                    name="vaccinationStatus"
                    required
                    defaultValue=""
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Select vaccination status
                    </option>
                    {vaccinationList.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </Field>
              </div>
            </FormSection>

            {/* Adoption */}
            <FormSection
              title="Adoption details"
              icon={<FaHeart size={12} />}
              description="Photos and a warm description get more requests."
            >
              <div className="space-y-4">
                <Field label="Image URL" required>
                  <div className="relative">
                    <MdImage
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                      size={17}
                    />
                    <input
                      name="imageUrl"
                      type="url"
                      required
                      onChange={updatePreview}
                      placeholder="https://example.com/milo.jpg"
                      className={`${inputClass} pl-10`}
                    />
                  </div>
                  <p className="mt-1 text-[11px] text-gray-400">
                    Upload to ImgBB or Postimages, then paste the direct image
                    URL here.
                  </p>
                </Field>

                <Field label="Adoption fee ($)" required>
                  <input
                    name="adoptionFee"
                    type="number"
                    min="0"
                    step="1"
                    required
                    onChange={updatePreview}
                    placeholder="e.g. 100"
                    className={inputClass}
                  />
                </Field>

                <Field label="Description" required>
                  <textarea
                    name="description"
                    required
                    rows={4}
                    placeholder="Share their personality, daily habits, what they love and the kind of home they would thrive in…"
                    className={`${inputClass} resize-none`}
                  />
                </Field>
              </div>
            </FormSection>

            {/* Owner */}
            <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Owner email
                </p>
                <p className="mt-0.5 text-sm font-semibold text-gray-700">
                  {user?.email || "Loading…"}{" "}
                  <span className="font-normal text-gray-400">
                    (auto-filled)
                  </span>
                </p>
              </div>
              <MdLock className="text-gray-400" size={18} />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => router.back()}
                className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="shine flex flex-[1.4] items-center justify-center gap-2 rounded-xl bg-orange-500 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Adding pet…
                  </>
                ) : (
                  <>
                    <MdPets size={18} /> Add pet
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Preview + tips */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
            <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">
              <MdCheckCircle className="text-green-500" size={13} /> Live
              preview
            </p>

            <div className="mt-3 overflow-hidden rounded-2xl border border-orange-100">
              <div className="relative h-40 bg-gradient-to-br from-orange-100 via-orange-50 to-amber-100">
                {preview.imageUrl ? (
                  <Image
                    src={preview.imageUrl}
                    alt="Pet preview"
                    fill
                    sizes="300px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-orange-300">
                    <FaPaw size={34} />
                  </div>
                )}
              </div>
              <div className="p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-extrabold text-gray-900">
                      {preview.name || "Your pet's name"}
                    </p>
                    <p className="truncate text-[11px] text-gray-400">
                      {preview.breed || "Breed"}{" "}
                      {preview.species ? `· ${preview.species}` : ""}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-extrabold text-orange-500">
                    {preview.adoptionFee ? `$${preview.adoptionFee}` : "$—"}
                  </p>
                </div>
                <p className="mt-1.5 flex items-center gap-1 text-[10px] text-gray-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                  {preview.location || "Location"}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-orange-50/60 p-4">
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-gray-900">
              <FaLightbulb className="text-amber-500" size={15} /> Tips for a
              great listing
            </h3>
            <ul className="mt-2.5 space-y-2">
              {[
                "Use a clear, bright photo of your pet.",
                "Be accurate about age, health and vaccination.",
                "Describe their personality — not just their looks.",
                "Set a fair adoption fee.",
              ].map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-2 text-[11px] leading-relaxed text-gray-600"
                >
                  <MdCheckCircle
                    size={13}
                    className="mt-0.5 shrink-0 text-green-500"
                  />
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <p className="flex items-center gap-1.5 text-xs font-bold text-gray-800">
              <FaShieldAlt size={13} className="text-emerald-500" /> Safe
              listing
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-gray-500">
              Your listing is tied to your verified account. You can edit or
              remove it at any time from My Listings.
            </p>
            <Link
              href="/all-pets"
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-orange-600"
            >
              See how listings look <MdArrowForward size={12} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function FormSection({ title, icon, description, children }) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <span className="grid h-6 w-6 place-items-center rounded-lg bg-orange-100 text-orange-500">
          {icon}
        </span>
        <div>
          <h2 className="text-sm font-extrabold text-gray-900">{title}</h2>
          <p className="text-[11px] text-gray-400">{description}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className={labelClass}>
        {label} {required && <span className="text-red-400">*</span>}
      </span>
      {children}
    </label>
  );
}
