import Reveal from "@/components/ui/Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  icon,
  align = "center",
  light = false,
}) {
  const centered = align === "center";

  return (
    <Reveal
      className={`mb-10 md:mb-14 ${
        centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"
      }`}
    >
      {eyebrow && (
        <span
          className={`mb-3 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] ${
            light
              ? "border-white/20 bg-white/10 text-orange-100"
              : "border-orange-200 bg-orange-50 text-orange-600"
          }`}
        >
          {icon}
          {eyebrow}
        </span>
      )}

      <h2
        className={`text-3xl font-extrabold leading-tight tracking-tight md:text-4xl lg:text-[2.65rem] ${
          light ? "text-white" : "text-gray-900"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-3 text-sm leading-relaxed md:text-base ${
            light ? "text-orange-100/80" : "text-gray-500"
          } ${centered ? "mx-auto max-w-xl" : ""}`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
