import Banner from "@/components/Banner";
import FeaturedPets from "@/components/FeaturedPets";
import HowItWorks from "@/components/HowItWorks";
import ProductShowcase from "@/components/ProductShowcase";
import FindYourMatch from "@/components/FindYourMatch";
import WhyAdopt from "@/components/WhyAdopt";
import SuccessStories from "@/components/SuccessStories";
import StatsBand from "@/components/StatsBand";
import TrustSection from "@/components/TrustSection";
import PetCareTips from "@/components/PetCareTips";
import FAQ from "@/components/FAQ";
import Newsletter from "@/components/Newsletter";

export const revalidate = 300;

async function getStats() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/stats`,
      { next: { revalidate: 300 } }
    );

    if (!res.ok) return null;
    const data = await res.json();
    if (!data || typeof data.availablePets !== "number") return null;
    return data;
  } catch (error) {
    console.error("Failed to fetch platform stats:", error);
    return null;
  }
}

export default async function Home() {
  const stats = await getStats();

  return (
    <>
      <Banner stats={stats} />
      <FeaturedPets />
      <HowItWorks />
      <ProductShowcase />
      <FindYourMatch />
      <WhyAdopt />
      <SuccessStories />
      <StatsBand stats={stats} />
      <TrustSection />
      <PetCareTips />
      <FAQ />
      <Newsletter />
    </>
  );
}
