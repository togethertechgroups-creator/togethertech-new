"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface PerspectiveFlipCardProps {
  className?: string;
  front: React.ReactNode;
  back: React.ReactNode;
  h?: string;
  w?: string;
}

/**
 * PerspectiveFlipCard (Card 14)
 * Uses standard rounded-2xl border radius and optimized 3D depth with pop-out perspective.
 */
export function PerspectiveFlipCard({
  className,
  front,
  back,
  h = "h-[500px]",
  w = "w-full",
}: PerspectiveFlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a, button")) return;
        setIsFlipped((prev) => !prev);
      }}
      className={cn("group/p-card [perspective:2000px] cursor-pointer", h, w, className)}
    >
      <div
        className={cn(
          "relative h-full w-full transition-all duration-700 [transform-style:preserve-3d]",
          "group-hover/p-card:[transform:rotateY(180deg)]",
          isFlipped ? "[transform:rotateY(180deg)]" : "",
          "rounded-[32px]"
        )}
      >
        {/* Front Face */}
        <div className="absolute inset-0 size-full rounded-[32px] border border-slate-100 bg-white text-slate-900 shadow-xl shadow-slate-200/50 [transform-style:preserve-3d] [backface-visibility:hidden]">
          <div className="size-full [transform-style:preserve-3d] p-5 sm:p-6 flex flex-col justify-between">
            {front}
          </div>
        </div>

        {/* Back Face */}
        <div className="absolute inset-0 size-full rounded-[32px] border border-slate-100 bg-white text-slate-900 shadow-2xl shadow-slate-300/60 [transform-style:preserve-3d] [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div className="size-full [transform-style:preserve-3d] p-6 sm:p-7 text-center flex flex-col items-center justify-between">
            {back}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PerspectiveFlipCard;
