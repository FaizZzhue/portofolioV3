"use client";

import { useState } from "react";
import { PROFILE } from "@/constants/profile";
import {
  buildContactMailtoHref,
  INITIAL_CONTACT_VALUES,
  validateContactForm,
  type ContactFormValues,
} from "@/lib/contact";

export function useContactForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_CONTACT_VALUES);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errorText) setErrorText(null);
    if (statusNote) setStatusNote(null);
  };

  const handleSend = async (): Promise<boolean> => {
    const validationError = validateContactForm(values);
    if (validationError) {
      setErrorText(validationError);
      return false;
    }

    setErrorText(null);
    // TODO(BE): Replace mailto fallback with a dedicated POST /api/contact email endpoint.
    window.location.href = buildContactMailtoHref(values, PROFILE.email);
    setValues(INITIAL_CONTACT_VALUES);
    setStatusNote("Mail client opened — looking forward to connecting!");
    return true;
  };

  return { values, errorText, statusNote, handleFieldChange, handleSend };
}
