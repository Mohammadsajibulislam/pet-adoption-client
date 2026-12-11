"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import {
  MdEmail,
  MdLock,
  MdPerson,
  MdImage,
  MdVisibility,
  MdVisibilityOff,
  MdArrowForward,
  MdCheckCircle,
} from "react-icons/md";
import { FaHeart, FaShieldAlt, FaPaw } from "react-icons/fa";

const perks = [
  "Save and track every adoption request",
  "List your own pets for adoption",
  "Manage requests from one dashboard",
];

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const validate = (name, email, password, confirmPassword) => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email))
      newErrors.email = "Enter a valid email address";
    if (password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    else if (!/[A-Z]/.test(password))
      newErrors.password = "Must contain at least one uppercase letter";
    else if (!/[a-z]/.test(password))
      newErrors.password = "Must contain at least one lowercase letter";
    if (password !== confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    return newErrors;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const photoURL = formData.get("photoURL");
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    const validationErrors = validate(name, email, password, confirmPassword);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setLoading(false);
      return;
    }
    setErrors({});

    const { data, error } = await authClient.signUp.email({
      name,
      email,
      password,
      image: photoURL,
    });
    setLoading(false);
    if (data) {
      toast.success("Account created successfully!");
      router.push("/login");
    }
    if (error) {
      toast.error(error.message || "Signup failed. Please try again.");
    }
  };

  const handleGoogleSignin = async () => {
    await authClient.signIn.social({ provider: "google" });
  };

  const inputBase =
    "w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-gray-300 focus:border-orange-400 focus:ring-2 focus:ring-orange-100";

  return (
    <div className="relative overflow-hidden bg-cream">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-orange-100/70 blur-3xl" />

      <div className="relative mx-auto grid min-h-[78vh] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Form */}
        <div className="mx-auto w-full max-w-md">
          <Link href="/" className="mb-7 inline-flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-2xl bg-orange-100 ring-1 ring-orange-200">
              <Image
                src="/pawnest-logo-icon.png"
                alt="PawNest"
                width={34}
                height={34}
              />
            </span>
            <span className="text-xl font-extrabold">
              <span className="text-gray-800">Paw</span>
              <span className="text-orange-500">Nest</span>
            </span>
          </Link>

          <h1 className="text-3xl font-extrabold text-gray-900">
            Create your account
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Join PawNest and find your companion.
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-3.5">
            <div>
              <label
                htmlFor="signup-name"
                className="mb-1.5 block text-xs font-bold text-gray-600"
              >
                Full name
              </label>
              <div className="relative">
                <MdPerson
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <input
                  id="signup-name"
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="John Doe"
                  className={inputBase}
                />
              </div>
              {errors.name && (
                <p className="mt-1 text-[11px] text-red-500">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="signup-email"
                className="mb-1.5 block text-xs font-bold text-gray-600"
              >
                Email
              </label>
              <div className="relative">
                <MdEmail
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}                />
                <input
                  id="signup-email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="john@example.com"
                  className={inputBase}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-[11px] text-red-500">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="signup-photo"
                className="mb-1.5 block text-xs font-bold text-gray-600"
              >
                Photo URL{" "}
                <span className="font-normal text-gray-400">(optional)</span>
              </label>
              <div className="relative">
                <MdImage
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <input
                  id="signup-photo"
                  type="url"
                  name="photoURL"
                  placeholder="https://example.com/photo.jpg"
                  className={inputBase}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="signup-password"
                className="mb-1.5 block text-xs font-bold text-gray-600"
              >
                Password
              </label>
              <div className="relative">
                <MdLock
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  autoComplete="new-password"
                  placeholder="Min 6 chars, 1 uppercase, 1 lowercase"
                  className={`${inputBase} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-600"
                >
                  {showPassword ? (
                    <MdVisibilityOff size={18} />
                  ) : (
                    <MdVisibility size={18} />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-[11px] text-red-500">
                  {errors.password}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="signup-confirm"
                className="mb-1.5 block text-xs font-bold text-gray-600"
              >
                Confirm password
              </label>
              <div className="relative">
                <MdLock
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <input
                  id="signup-confirm"
                  type={showConfirm ? "text" : "password"}
                  name="confirmPassword"
                  required
                  autoComplete="new-password"
                  placeholder="Re-enter your password"
                  className={`${inputBase} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((v) => !v)}
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-600"
                >
                  {showConfirm ? (
                    <MdVisibilityOff size={18} />
                  ) : (
                    <MdVisibility size={18} />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-[11px] text-red-500">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="shine flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Creating account…
                </>
              ) : (
                <>
                  Create account <MdArrowForward size={16} />
                </>
              )}
            </button>
          </form>

          <div className="my-4 flex items-center gap-3">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-xs text-gray-400">or continue with</span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          <button
            onClick={handleGoogleSignin}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white py-3 text-sm font-semibold text-gray-700 transition hover:border-gray-300 hover:bg-gray-50"
          >
            <FcGoogle size={20} />
            Sign up with Google
          </button>

          <p className="mt-5 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-bold text-orange-500 hover:underline"
            >
              Login
            </Link>
          </p>
        </div>

        {/* Visual */}
        <div className="relative hidden lg:block">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 p-8 text-white shadow-2xl shadow-gray-900/25">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-orange-500/20 blur-2xl" />
            <FaPaw className="pointer-events-none absolute bottom-10 right-10 animate-float text-white/5" size={90} />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/25 bg-orange-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-orange-300">
                <FaHeart size={10} /> Join the community
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight">
                A home for every pet.
                <br />
                <span className="text-orange-400">A friend for every home.</span>
              </h2>

              <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-400">
                One account gives you everything you need to adopt, rehome and
                track the journey from first hello to forever home.
              </p>

              <ul className="mt-6 space-y-3">
                {perks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-center gap-2.5 text-sm text-gray-300"
                  >
                    <MdCheckCircle
                      size={17}
                      className="shrink-0 text-green-400"
                    />
                    {perk}
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <FaShieldAlt className="text-orange-400" size={13} />
                  Privacy first
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-gray-400">
                  Passwords are hashed, sessions are JWT-based and your adoption
                  requests are only visible to you and the pet owner.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
