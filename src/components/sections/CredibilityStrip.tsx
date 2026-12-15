import React from "react";
import { ShieldCheck, Clock, Users, Sparkles } from "lucide-react";
import { CREDIBILITY_ITEMS, CredibilityItem } from "@/data/gym-config";
import { Reveal } from "@/components/ui/Reveal";

const ICON_MAP: Record<CredibilityItem["icon"], React.ComponentType<{ className?: string }>> = {
  ShieldCheck,
  Clock,
  Users,
  Sparkles,
};

export function CredibilityStrip() {
  return (
    <section className="border-b border-[#E4E4E7] bg-[#F8F9FA] py-8 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="sr-only">
          Why Train at Pro 16 Fitness in Vavol, Gandhinagar
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {CREDIBILITY_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal key={item.id} delay={idx * 0.06}>
                <div className="group h-full rounded-2xl border border-[#E4E4E7] bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#D92626]/30 hover:shadow-md sm:p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D92626]/10 text-[#D92626] transition-colors group-hover:bg-[#D92626] group-hover:text-white sm:h-12 sm:w-12">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-type-card font-bold uppercase leading-tight tracking-tight text-[#1A1A1A] sm:mt-4 sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-type-secondary leading-[1.45] line-clamp-3 text-[#52525B] sm:mt-2 sm:text-sm sm:leading-relaxed sm:line-clamp-none">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
