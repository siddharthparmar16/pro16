"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TrialModal } from "@/components/ui/TrialModal";

export interface TrialPlanSelection {
  id: string;
  label: string;
  priceText: string;
}

export type OpenModalOptions =
  | { mode: "plan"; plan: TrialPlanSelection }
  | { mode?: "freePass"; plan?: undefined };

type OpenModalFn = (options?: OpenModalOptions) => void;

const TrialModalContext = createContext<OpenModalFn>(() => {});

/**
 * Returns a callback to open the trial/plan enquiry modal from any client component.
 */
export function useTrialModal(): OpenModalFn {
  return useContext(TrialModalContext);
}

/**
 * Shared site chrome (navbar, footer, and trial modal) mounted in the root layout.
 */
export function SiteShell({ children }: { children: React.ReactNode }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"plan" | "freePass">("freePass");
  const [selectedPlan, setSelectedPlan] = useState<TrialPlanSelection | undefined>(
    undefined
  );
  const hasInteractedRef = useRef(false);

  const handleOpenModal: OpenModalFn = (options?: OpenModalOptions) => {
    hasInteractedRef.current = true;
    if (options?.mode === "plan" && options.plan) {
      setModalMode("plan");
      setSelectedPlan(options.plan);
    } else {
      setModalMode("freePass");
      setSelectedPlan(undefined);
    }
    setModalOpen(true);
  };

  useEffect(() => {
    if (window.sessionStorage.getItem("pro16_popup_shown") === "1") {
      return;
    }

    const timer = window.setTimeout(() => {
      if (!hasInteractedRef.current) {
        hasInteractedRef.current = true;
        window.sessionStorage.setItem("pro16_popup_shown", "1");
        setModalMode("freePass");
        setSelectedPlan(undefined);
        setModalOpen(true);
      }
    }, 5000);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <TrialModalContext.Provider value={handleOpenModal}>
      <div className="flex min-h-screen flex-col">
        <Navbar onOpenModal={handleOpenModal} />
        <main className="flex-1">{children}</main>
        <Footer />
        <TrialModal
          isOpen={modalOpen}
          mode={modalMode}
          plan={selectedPlan}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </TrialModalContext.Provider>
  );
}
