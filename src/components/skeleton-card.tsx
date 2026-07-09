"use client";

import { motion } from "framer-motion";

export function SkeletonCard() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="rounded-xl border border-border bg-background p-6 space-y-4"
    >
      <div className="h-12 w-12 rounded-lg bg-zinc-200 animate-pulse" />
      <div className="h-5 w-3/4 rounded bg-zinc-200 animate-pulse" />
      <div className="space-y-2">
        <div className="h-3 w-full rounded bg-zinc-200 animate-pulse" />
        <div className="h-3 w-5/6 rounded bg-zinc-200 animate-pulse" />
      </div>
    </motion.div>
  );
}

export function SkeletonHero() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-900 px-6">
      <div className="w-full max-w-3xl space-y-6 text-center">
        <div className="mx-auto h-6 w-48 rounded-full bg-zinc-700 animate-pulse" />
        <div className="mx-auto h-16 w-96 rounded bg-zinc-700 animate-pulse max-w-full" />
        <div className="mx-auto h-10 w-80 rounded bg-zinc-700 animate-pulse max-w-full" />
        <div className="mx-auto h-4 w-64 rounded bg-zinc-700 animate-pulse" />
        <div className="flex justify-center gap-4 pt-4">
          <div className="h-12 w-36 rounded-full bg-zinc-700 animate-pulse" />
          <div className="h-12 w-36 rounded-full bg-zinc-700/50 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonServicesGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function SkeletonTestimonial() {
  return (
    <div className="rounded-xl border border-border bg-background p-6 space-y-3">
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-4 w-4 rounded bg-zinc-200 animate-pulse" />
        ))}
      </div>
      <div className="space-y-2">
        <div className="h-3 w-full rounded bg-zinc-200 animate-pulse" />
        <div className="h-3 w-full rounded bg-zinc-200 animate-pulse" />
        <div className="h-3 w-4/6 rounded bg-zinc-200 animate-pulse" />
      </div>
      <div className="h-4 w-24 rounded bg-zinc-200 animate-pulse" />
    </div>
  );
}
