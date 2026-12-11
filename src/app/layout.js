import { Inter, Josefin_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  variable: "--font-josefin",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://pet-adoption-client-seven.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PawNest — Find Your New Best Friend",
    template: "%s · PawNest",
  },
  description:
    "PawNest is a full-stack pet adoption platform connecting loving families with pets who need a home. Browse, filter and send adoption requests in minutes.",
  keywords: [
    "pet adoption",
    "adopt a pet",
    "dog adoption",
    "cat adoption",
    "pet adoption platform",
    "PawNest",
    "MERN stack project",
  ],
  authors: [{ name: "Mohammad Sajibul Islam" }],
  creator: "PawNest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "PawNest",
    title: "PawNest — Find Your New Best Friend",
    description:
      "Browse adoptable pets, send a request and give a rescue a forever home. A full-stack adoption platform built with Next.js, Express and MongoDB.",
    images: [
      {
        url: "/hero-banner-pets6.png",
        width: 1200,
        height: 630,
        alt: "PawNest pet adoption platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PawNest — Find Your New Best Friend",
    description:
      "A full-stack pet adoption platform. Browse pets, request an adoption and track every step.",
    images: ["/hero-banner-pets6.png"],
  },
  icons: {
    icon: "/pawnest-logo-icon.png",
    apple: "/pawnest-logo-icon.png",
  },
};

export const viewport = {
  themeColor: "#f97316",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${josefin.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans text-gray-700">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              borderRadius: "14px",
              background: "#ffffff",
              color: "#1f2937",
              border: "1px solid #ffedd5",
              boxShadow: "0 18px 40px -24px rgba(15, 23, 42, 0.35)",
              fontSize: "14px",
              fontWeight: 500,
            },
            success: {
              iconTheme: { primary: "#f97316", secondary: "#fff7ed" },
            },
            error: {
              iconTheme: { primary: "#ef4444", secondary: "#fef2f2" },
            },
          }}
        />
      </body>
    </html>
  );
}
