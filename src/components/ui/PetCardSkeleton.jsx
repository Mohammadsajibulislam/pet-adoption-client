export function PetCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm">
      <div className="skeleton aspect-[4/3] w-full" />
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between gap-4">
          <div className="skeleton h-4 w-24 rounded-full" />
          <div className="skeleton h-4 w-10 rounded-full" />
        </div>
        <div className="skeleton h-3 w-16 rounded-full" />
        <div className="flex gap-2 pt-1">
          <div className="skeleton h-3 w-12 rounded-full" />
          <div className="skeleton h-3 w-12 rounded-full" />
          <div className="skeleton h-3 w-16 rounded-full" />
        </div>
        <div className="skeleton mt-4 h-8 w-full rounded-xl" />
      </div>
    </div>
  );
}

export function PetGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <PetCardSkeleton key={i} />
      ))}
    </div>
  );
}

export default PetCardSkeleton;
