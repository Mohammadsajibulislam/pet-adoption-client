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
  MdVisibility,
  MdVisibilityOff,
  MdArrowForward,
} from "react-icons/md";
import { FaHeart, FaShieldAlt, FaPaw, FaCheckCircle } from "react-icons/fa";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const { data, error } = await authClient.signIn.email({
      email: formData.get("email"),
      password: formData.get("password"),
    });
    setLoading(false);
    if (data) {
      toast.success("Welcome back!");
      router.push("/");
    }
    if (error) {
      toast.error(error.message || "Login failed. Please try again.");
    }
  };

  const handleGoogleSignin = async () => {
    await authClient.signIn.social({ provider: "google" });
  };

  return (
    <div className="relative overflow-hidden bg-cream">
      <div className="pointer-events-none absolute -left-20 top-20 h-64 w-64 rounded-full bg-orange-100/70 blur-3xl" />

      <div className="relative mx-auto grid min-h-[78vh] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Form */}
        <div className="mx-auto w-full max-w-md">
          <Link href="/" className="mb-8 inline-flex items-center gap-2.5">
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
            Welcome back 👋
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Login to continue your adoption journey.
          </p>

          <form onSubmit={onSubmit} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-xs font-bold text-gray-600"
              >
                Email address
              </label>
              <div className="relative">
                <MdEmail
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <input
                  id="login-email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="john@example.com"
                  className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-gray-300 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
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
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-11 text-sm outline-none transition placeholder:text-gray-300 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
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
            </div>

            <button
              type="submit"
              disabled={loading}
              className="shine flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Logging in…
                </>
              ) : (
                <>
                  Login to PawNest <MdArrowForward size={17} />
                </>
              )}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-xs text-gray-400">or continue with</span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          <button
            onClick={handleGoogleSignin}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white py-3.5 text-sm font-semibold text-gray-700 transition hover:border-gray-300 hover:bg-gray-50"
          >
            <FcGoogle size={21} />
            Sign in with Google
          </button>

          <p className="mt-6 text-center text-sm text-gray-500">
            Do not have an account?{" "}
            <Link
              href="/signup"
              className="font-bold text-orange-500 hover:underline"
            >
              Sign up free
            </Link>
          </p>

          <div className="mt-6 flex items-center justify-center gap-2 text-[11px] text-gray-400">
            <FaShieldAlt className="text-green-500" size={12} />
            Secure login · JWT sessions · No spam
          </div>
        </div>

        {/* Visual */}
        <div className="relative hidden lg:block">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-orange-500 via-orange-500 to-orange-600 p-8 shadow-2xl shadow-orange-500/25">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-white/10" />
            <FaPaw className="pointer-events-none absolute right-10 top-10 animate-float text-white/15" size={48} />

            <div className="relative">
              <div className="relative mx-auto h-64 w-full max-w-sm overflow-hidden rounded-[2rem] border border-white/25 bg-white/10 p-2 backdrop-blur">
                <div className="relative h-full overflow-hidden rounded-[1.6rem]">
                  <Image
                    src="/hero-banner-pets6.png"
                    alt="Adoptable pets"
                    fill
                    sizes="420px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <div className="mt-7 text-white">
                <h2 className="text-2xl font-extrabold leading-tight">
                  Find your perfect companion.
                </h2>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-orange-100">
                  Thousands of pets are waiting for a loving home. Login to
                  track your requests and meet your match.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {[
                  { label: "Verified owners", icon: <FaCheckCircle size={12} /> },
                  { label: "Health checked", icon: <FaShieldAlt size={11} /> },
                  { label: "Secure requests", icon: <FaShieldAlt size={11} /> },
                  { label: "Real happy homes", icon: <FaHeart size={11} /> },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-2 text-[11px] font-semibold text-orange-50 ring-1 ring-white/15"
                  >
                    <span className="text-orange-200">{item.icon}</span>
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
