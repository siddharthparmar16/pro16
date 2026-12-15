"use client";

import { useCallback, useState } from "react";
import {
  LeadApiResponse,
  LeadSubmissionPayload,
  ValidatedLead,
  validateLeadPayload,
} from "@/lib/lead-schema";

export type LeadSubmitStatus = "idle" | "submitting" | "success" | "error";

export interface UseLeadSubmitResult {
  status: LeadSubmitStatus;
  errorMessage: string | null;
  fieldErrors: Partial<Record<"name" | "phone" | "interest" | "slot", string>>;
  submittedLead: ValidatedLead | null;
  submit: (payload: LeadSubmissionPayload) => Promise<boolean>;
  reset: () => void;
}

export function useLeadSubmit(): UseLeadSubmitResult {
  const [status, setStatus] = useState<LeadSubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<"name" | "phone" | "interest" | "slot", string>>
  >({});
  const [submittedLead, setSubmittedLead] = useState<ValidatedLead | null>(null);

  const reset = useCallback(() => {
    setStatus("idle");
    setErrorMessage(null);
    setFieldErrors({});
    setSubmittedLead(null);
  }, []);

  const submit = useCallback(async (payload: LeadSubmissionPayload): Promise<boolean> => {
    const clientValidation = validateLeadPayload(payload, { checkTiming: false });
    if (!clientValidation.ok) {
      setStatus("error");
      setErrorMessage(clientValidation.error);
      setFieldErrors(clientValidation.fieldErrors ?? {});
      return false;
    }

    setStatus("submitting");
    setErrorMessage(null);
    setFieldErrors({});

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as LeadApiResponse;

      if (!response.ok || !data.ok || !data.lead) {
        setStatus("error");
        setErrorMessage(
          data.error || "Unable to submit your request right now. Please call or WhatsApp us."
        );
        setFieldErrors(data.fieldErrors ?? {});
        return false;
      }

      setSubmittedLead(data.lead);
      setStatus("success");
      return true;
    } catch {
      setStatus("error");
      setErrorMessage(
        "Connection error while sending your details. Please call or WhatsApp us directly."
      );
      return false;
    }
  }, []);

  return {
    status,
    errorMessage,
    fieldErrors,
    submittedLead,
    submit,
    reset,
  };
}
