import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { MdPets, MdArrowForward, MdCheckCircle } from "react-icons/md";
import { FaBone, FaPersonRunning, FaSyringe, FaShower } from "react-icons/fa6";

const tips = [
  {
    icon: <FaBone size={22} />,
    title: "Balanced diet",
    description:
      "Feed species-appropriate food in the right portions. Avoid human junk food and keep fresh water available.",
    tone: "from-orange-400 to-amber-500",
    tag: "Nutrition",
  },
  {
    icon: <FaPersonRunning size={22} />,
    title: "Daily exercise",
    description:
      "Regular walks, play and enrichment keep pets physically healthy and mentally happy.",
    tone: "from-sky-400 to-blue-500",
    tag: "Activity",
  },
  {
    icon: <FaSyringe size={22} />,
    title: "Vet checkups",
    description:
      "Annual visits catch problems early. Keep vaccinations up to date and save your vet's number.",
    tone: "from-emerald-400 to-teal-500",
    tag: "Health",
  },
  {
    icon: <FaShower size={22} />,
    title: "Grooming",
    description:
      "Regular baths and brushing prevent skin issues and strengthen the bond between you and your pet.",
    tone: "from-violet-400 to-purple-500",
    tag: "Care",
  },
];

export default function PetCareTips() {
  return (
    <section id="pet-care" className="relative bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Be a great owner"
          icon={<MdPets size={14} />}
          title={
            <>
              Small habits, <span className="text-orange-500">happy pets</span>
            </>
          }
          description="Adoption is the beginning, not the finish line. These four basics keep your new companion healthy and settled."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tips.map((tip, index) => (
            <Reveal key={tip.title} delay={index * 80}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-orange-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${tip.tone} text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}
                  >
                    {tip.icon}
                  </span>
                  <span className="rounded-full bg-gray-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-gray-400">
                    {tip.tag}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-extrabold text-gray-900">
                  {tip.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
                  {tip.description}
                </p>

                <div className="mt-4 flex items-center gap-1.5 border-t border-gray-100 pt-3 text-[11px] font-semibold text-orange-500">
                  <MdCheckCircle size={13} /> Pro tip included
                  <MdArrowForward
                    size={12}
                    className="ml-auto opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
