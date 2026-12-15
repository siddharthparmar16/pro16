import React from "react";
import Image from "next/image";
import { TRAINERS_SECTION } from "@/data/gym-config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function TrainersSection() {
  const realTrainers = TRAINERS_SECTION.trainers.filter(
    (trainer) =>
      !trainer.isPlaceholder &&
      Boolean(trainer.image?.trim()) &&
      Boolean(trainer.name.trim()) &&
      !/^\[.*\]$/.test(trainer.name.trim())
  );

  if (realTrainers.length === 0) {
    return null;
  }

  return (
    <section
      id="trainers"
      className="border-t border-white/10 bg-[#0D0D0F] py-8 text-[#F5F5F5] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={TRAINERS_SECTION.eyebrow}
          heading={TRAINERS_SECTION.heading}
          subheading={TRAINERS_SECTION.subheading}
          theme="dark"
        />

        <div className="mt-6 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {realTrainers.map((trainer, idx) => (
            <Reveal key={trainer.id} delay={idx * 0.06}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1E1E24] transition-all duration-300 hover:-translate-y-1 hover:border-[#C8FF00]/40 sm:rounded-3xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#141418]">
                  <Image
                    src={trainer.image as string}
                    alt={trainer.imageAlt || trainer.name}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1E1E24] via-[#1E1E24]/40 to-transparent" />
                </div>

                <div className="p-4 sm:p-5">
                  <span className="inline-block rounded-full bg-[#D92626]/20 px-2.5 py-0.5 text-type-meta font-bold uppercase tracking-label-mobile text-[#FF6B6B] sm:tracking-wider">
                    {trainer.role}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-type-card font-extrabold uppercase tracking-tight text-white sm:text-2xl">
                    {trainer.name}
                  </h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
