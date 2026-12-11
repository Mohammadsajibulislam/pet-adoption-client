import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import CountUp from "@/components/ui/CountUp";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  MdPets,
  MdVerified,
  MdFavorite,
  MdForum,
  MdChevronRight,
} from "react-icons/md";

const StatsBand = ({ stats }) => {
  if (!stats) return null;

  const items = [
    {
      value: stats.availablePets || 0,
      label: "Pets available now",
      icon: <MdPets size={20} />,
    },
    {
      value: stats.adoptedPets || 0,
      label: "Successful adoptions",
      icon: <MdFavorite size={19} />,
    },
    {
      value: stats.owners || 0,
      label: "Verified pet owners",
      icon: <MdVerified size={19} />,
    },
    {
      value: stats.totalRequests || 0,
      label: "Requests handled",
      icon: <MdForum size={19} />,
    },
  ];

  const recent = Array.isArray(stats.recentAdoptions)
    ? stats.recentAdoptions.slice(0, 4)
    : [];

  return (
    <section className="relative overflow-hidden bg-gray-950 py-16 md:py-20">
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-orange-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.06)_1px,transparent_0)] [background-size:26px_26px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          light
          eyebrow="Live impact"
          icon={<MdPets size={14} />}
          title={
            <>
              Numbers from the{" "}
              <span className="text-orange-400">PawNest community</span>
            </>
          }
          description="These figures come straight from the live database — no invented milestones, just real activity."
        />

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {items.map((item, index) => (
            <Reveal key={item.label} delay={index * 90}>
              <div className="group h-full rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur transition hover:-translate-y-1 hover:border-orange-500/30 hover:bg-white/[0.07]">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-orange-500/15 text-orange-400 transition group-hover:bg-orange-500 group-hover:text-white">
                  {item.icon}
                </span>
                <p className="mt-4 text-3xl font-extrabold text-white md:text-4xl">
                  <CountUp value={item.value} suffix="+" />
                </p>
                <p className="mt-1 text-xs font-medium text-gray-400">
                  {item.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {recent.length > 0 && (
          <Reveal delay={200} className="mt-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                  </span>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-300">
                    Recently adopted
                  </p>
                </div>
                <span className="hidden items-center gap-1 text-[11px] font-medium text-gray-500 sm:inline-flex">
                  Updated live <MdChevronRight size={13} />
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {recent.map((pet) => (
                  <div
                    key={pet._id}
                    className="flex items-center gap-2.5 rounded-2xl bg-white/[0.04] px-2.5 py-2 ring-1 ring-white/5"
                  >
                    {pet.imageUrl ? (
                      <Image
                        src={pet.imageUrl}
                        alt={pet.name}
                        width={36}
                        height={36}
                        className="h-9 w-9 rounded-full object-cover ring-2 ring-orange-500/30"
                      />
                    ) : (
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-orange-500/20 text-orange-300">
                        <MdPets size={16} />
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-white">
                        {pet.name}
                      </p>
                      <p className="truncate text-[10px] text-gray-500">
                        {pet.species} · home found
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
};

export default StatsBand;
