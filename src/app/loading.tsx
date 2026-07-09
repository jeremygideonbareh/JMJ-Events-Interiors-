import { SkeletonHero, SkeletonServicesGrid, SkeletonTestimonial } from "@/components/skeleton-card";

export default function Loading() {
  return (
    <div>
      <SkeletonHero />
      <section className="py-24 px-6 bg-surface">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <div className="mx-auto h-4 w-24 rounded bg-zinc-200 animate-pulse" />
            <div className="mx-auto h-10 w-64 rounded bg-zinc-200 animate-pulse" />
            <div className="mx-auto h-0.5 w-16 bg-zinc-200" />
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <div className="h-4 w-full rounded bg-zinc-200 animate-pulse" />
              <div className="h-4 w-full rounded bg-zinc-200 animate-pulse" />
              <div className="h-4 w-3/4 rounded bg-zinc-200 animate-pulse" />
            </div>
            <div className="aspect-[4/3] rounded-2xl bg-zinc-200 animate-pulse" />
          </div>
        </div>
      </section>
      <section className="py-24 px-6 bg-card">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <div className="mx-auto h-4 w-24 rounded bg-zinc-200 animate-pulse" />
            <div className="mx-auto h-10 w-48 rounded bg-zinc-200 animate-pulse" />
            <div className="mx-auto h-0.5 w-16 bg-zinc-200" />
          </div>
          <SkeletonServicesGrid />
        </div>
      </section>
      <section className="py-24 px-6 bg-surface">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <div className="mx-auto h-4 w-32 rounded bg-zinc-200 animate-pulse" />
            <div className="mx-auto h-10 w-64 rounded bg-zinc-200 animate-pulse" />
            <div className="mx-auto h-0.5 w-16 bg-zinc-200" />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonTestimonial key={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
