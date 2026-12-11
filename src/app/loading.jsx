import { FaPaw } from "react-icons/fa";

export default function Loading() {
  return (
    <div className="relative flex min-h-[70vh] flex-col items-center justify-center gap-5 overflow-hidden bg-cream">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-30" />

      <div className="relative">
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-orange-200/60" />
        <span className="grid h-16 w-16 place-items-center rounded-3xl bg-white text-orange-500 shadow-lg shadow-orange-500/15">
          <FaPaw size={26} className="animate-wiggle" />
        </span>
      </div>

      <div className="text-center">
        <p className="text-sm font-extrabold tracking-tight text-gray-800">
          Sniffing out the good stuff…
        </p>
        <p className="mt-1 text-xs text-gray-400">Just a moment.</p>
      </div>

      <div className="flex gap-1.5" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-2 w-2 animate-bounce rounded-full bg-orange-400"
            style={{ animationDelay: `${i * 120}ms` }}
          />
        ))}
      </div>
    </div>
  );
}
