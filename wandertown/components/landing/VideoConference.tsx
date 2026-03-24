"use client";

import type { ComponentPropsWithoutRef } from "react";

type Props = ComponentPropsWithoutRef<"div">;

export default function VideoConference({ className = "", ...props }: Props) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-[#EBEBEB] bg-[#1a1a24] shadow-xl ${className}`}
      {...props}
    >
      <div className="aspect-video w-full bg-linear-to-br from-[#2D2D44] via-[#3d3d52] to-[#252530]">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#3C8D5F]" />
              <span className="text-sm font-medium text-white/90">Gather Space</span>
            </div>
            <div className="flex gap-2">
              <span className="h-8 w-8 rounded-lg bg-white/10" />
              <span className="h-8 w-8 rounded-lg bg-white/10" />
            </div>
          </div>
          <div className="relative flex flex-1 items-center justify-center p-6">
            <div className="grid max-w-md grid-cols-2 gap-3 sm:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="aspect-square rounded-xl bg-white/5 ring-1 ring-white/10"
                  style={{ opacity: 0.35 + (i % 3) * 0.15 }}
                />
              ))}
            </div>
            <p className="absolute bottom-4 left-0 right-0 text-center text-sm text-white/50">
              Video preview — connect your space to go live
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
