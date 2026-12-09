import Image from "next/image";
import { projects } from "@/data/projects";
import FeaturedProject from "@/components/FeaturedProject";
import RoomLabel from "@/components/RoomLabel";
import { roomAttrs } from "@/data/rooms";
import WorkRecord from "@/components/WorkRecord";
import Tilt from "@/components/Tilt";

export default function Projects() {
  return (
    <section
      {...roomAttrs("projects")}
      data-sketch="<Projects />"
      className="relative border-b-4 border-ink px-6 py-24 sm:px-12 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <RoomLabel id="projects" />
        <header className="reveal border-b-2 border-ink pb-6">
          <h2 className="font-display text-4xl uppercase tracking-tight sm:text-6xl">The Works</h2>
          <p className="mt-3 max-w-[52ch] text-base leading-relaxed">Projects: the software and AI tools I&apos;ve built.</p>
        </header>

        <div className="mt-12">
          <FeaturedProject />
        </div>

        <div className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {projects.map((project, i) => {
            const flipped = i % 2 === 1;
            return (
              <article
                key={project.slug}
                id={`artifact-${project.slug}`}
                className={`reveal flex scroll-mt-32 gap-6 ${flipped ? "flex-col-reverse md:mt-14" : "flex-col"}`}
              >
                <Tilt
                  className={`brutal-shadow-sm relative w-full border-2 border-ink ${
                    flipped ? "aspect-[16/10]" : "aspect-[4/3]"
                  }`}
                >
                  <Image src={project.image} alt={project.title} fill sizes="(min-width: 768px) 45vw, 90vw" placeholder="blur" className="object-cover" />
                </Tilt>

                <div className="border-t-4 border-ink pt-4">
                  <WorkRecord work={project} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
