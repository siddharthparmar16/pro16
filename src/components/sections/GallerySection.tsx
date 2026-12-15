"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";
import { GALLERY_SECTION, GalleryItem } from "@/data/gym-config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const CATEGORIES = [
  "All",
  "Strength Floor",
  "Cardio Studio",
  "Personal Training",
  "Steambath & Shower",
] as const;

type FilterCategory = (typeof CATEGORIES)[number];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeCategory === "All"
      ? GALLERY_SECTION.items
      : GALLERY_SECTION.items.filter((item) => item.category === activeCategory);

  return (
    <section id="facility" className="bg-[#F8F9FA] py-8 text-[#1A1A1A] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 sm:gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={GALLERY_SECTION.eyebrow}
            heading={GALLERY_SECTION.heading}
            subheading={GALLERY_SECTION.subheading}
            theme="light"
          />

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-3 py-1.5 text-type-meta font-bold uppercase tracking-label-mobile transition-all cursor-pointer sm:px-4 sm:py-2 sm:text-xs sm:tracking-wider ${active
                    ? "bg-[#1A1A1A] text-[#C8FF00] shadow-sm"
                    : "border border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#1A1A1A] hover:text-[#1A1A1A]"
                    }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Photo Grid */}
        <div className="mt-6 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {visibleItems.map((item, idx) => {
            const isHeroSpan = activeCategory === "All" && idx === 0;
            return (
              <Reveal
                key={item.id}
                delay={idx * 0.05}
                className={isHeroSpan ? "sm:col-span-2 lg:col-span-2" : ""}
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className={`group relative block w-full overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#1E1E24] text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer sm:rounded-3xl ${isHeroSpan ? "aspect-[16/9]" : "aspect-[4/3]"
                    }`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    loading="lazy"
                    sizes={
                      isHeroSpan
                        ? "(max-width: 1024px) 100vw, 66vw"
                        : "(max-width: 768px) 100vw, 33vw"
                    }
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F]/90 via-[#0D0D0F]/20 to-transparent" />

                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                    <span className="inline-block rounded-full bg-[#D92626] px-2.5 py-0.5 text-type-meta font-bold uppercase tracking-label-mobile text-white sm:tracking-wider">
                      {item.category}
                    </span>
                    <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-type-card font-bold uppercase text-white sm:mt-2 sm:text-2xl lg:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 truncate text-type-meta text-[#D4D4D8] sm:whitespace-normal sm:text-sm">
                      {item.caption}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#0D0D0F] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close image preview"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-[#D92626] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 text-white">
              <span className="text-xs font-bold uppercase tracking-wider text-[#C8FF00]">
                {lightboxItem.category}
              </span>
              <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold uppercase">
                {lightboxItem.title}
              </h3>
              <p className="mt-1 text-sm text-[#A1A1AA]">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
