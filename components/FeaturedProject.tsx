"use client";

import { useState } from "react";
import Image from "next/image";
import { featuredProject } from "@/data/projects";
import Tilt from "@/components/Tilt";
import WorkRecord from "@/components/WorkRecord";

const pad = (n: number) => String(n).padStart(2, "0");

export default function FeaturedProject() {
  const [index, setIndex] = useState(0);
  const { images } = featuredProject;

  function go(direction: 1 | -1) {
    setIndex((i) => (i + direction + images.length) % images.length);
  }

  return (
    <div id={`artifact-${featuredProject.slug}`} className="reveal scroll-mt-32">
      <p className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.3em]">
        <span>Featured work</span>
        <span className="h-px flex-1 bg-ink" />
      </p>

      <div className="mt-8 grid items-start gap-10 border-2 border-ink p-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14 md:p-10">
        <div className="mx-auto w-full max-w-[280px] md:max-w-[320px]">
          <Tilt className="brutal-shadow-sm relative aspect-[9/16] w-full border-2 border-ink">
            {/* keyed so each screenshot blurs up from its own placeholder instead of swapping in late */}
            <Image
              key={index}
              src={images[index]}
              alt={`${featuredProject.title} screenshot ${index + 1}`}
              fill
              sizes="(min-width: 768px) 320px, 280px"
              placeholder="blur"
              className="object-cover"
            />
          </Tilt>

          <div className="mt-6 flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em]">
            <button type="button" aria-label="Previous screenshot" onClick={() => go(-1)} className="px-1 hover:underline">
              ←
            </button>
            <span>
              {pad(index + 1)} / {pad(images.length)}
            </span>
            <button type="button" aria-label="Next screenshot" onClick={() => go(1)} className="px-1 hover:underline">
              →
            </button>
          </div>
        </div>

        <div>
          <WorkRecord work={featuredProject} size="lg" />
        </div>
      </div>
    </div>
  );
}
