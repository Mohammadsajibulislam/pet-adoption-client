import Link from "next/link";
import { MdPets, MdArrowForward } from "react-icons/md";
import Reveal from "@/components/ui/Reveal";
import FeaturedPetsClient from "@/components/FeaturedPetsClient";

const FeaturedPets = async () => {
  let pets = [];

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/pets/featured`,
      { next: { revalidate: 900 } }
    );

    if (res.ok) {
      const data = await res.json();
      pets = Array.isArray(data) ? data : [];
    }
  } catch (error) {
    console.error("Failed to fetch featured pets:", error);
    pets = [];
  }

  return (
    <section id="featured-pets" className="relative bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-orange-600">
              <MdPets size={14} /> Featured pets
            </span>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-4xl lg:text-[2.65rem]">
              Meet some of our{" "}
              <span className="text-orange-500">newest friends</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-500 md:text-base">
              Fresh from verified owners and ready to meet you. Every profile
              includes health, vaccination and location details.
            </p>
          </div>

          <Link
            href="/all-pets"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-orange-200 bg-white px-5 py-3 text-sm font-bold text-orange-600 transition hover:-translate-y-0.5 hover:bg-orange-50 md:self-auto"
          >
            View all pets
            <MdArrowForward
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </Reveal>

        <FeaturedPetsClient pets={pets} />
      </div>
    </section>
  );
};

export default FeaturedPets;
