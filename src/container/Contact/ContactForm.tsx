"use client";

import { useState } from "react";
import { FoldSend } from "@/components/ui/FoldSend";
import { PROFILE } from "@/constants/profile";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";
import { cn } from "@/lib/utils";

interface FormValues {
  name: string;
  email: string;
  message: string;
}

const INITIAL_VALUES: FormValues = { name: "", email: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactForm = () => {
  const { safeIsDark } = useHydratedTheme();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errorText) setErrorText(null);
    if (statusNote) setStatusNote(null);
  };

  const handleSend = async (): Promise<boolean> => {
    const trimmedName = values.name.trim();
    const trimmedEmail = values.email.trim();
    const trimmedMessage = values.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorText("Please fill in your name, email, and message.");
      return false;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setErrorText("Please enter a valid email address.");
      return false;
    }

    setErrorText(null);

    // TODO(BE): Replace mailto fallback with a dedicated POST /api/contact email endpoint.
    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

    setValues(INITIAL_VALUES);
    setStatusNote("Mail client opened — looking forward to connecting!");
    return true;
  };

  const inputClass = cn(
    "w-full rounded-xl border px-4 py-3 text-sm font-medium outline-none transition-colors duration-200 placeholder:text-text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/20",
    safeIsDark
      ? "border-pink-400/20 bg-[#140a11]/75 text-pink-50 focus:bg-[#1a0d16]"
      : "border-primary/20 bg-white/85 text-text focus:bg-white",
  );

  return (
    <form
      noValidate
      onSubmit={(event) => event.preventDefault()}
      className={cn(
        "space-y-4 rounded-2xl border p-5 backdrop-blur-md sm:p-7",
        safeIsDark
          ? "border-pink-400/20 bg-[#120810]/65 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
          : "border-primary/15 bg-white/75 shadow-[0_18px_42px_rgba(236,72,153,0.1)]",
      )}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => handleFieldChange("name", event.target.value)}
            placeholder="Your name"
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => handleFieldChange("email", event.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={values.message}
          onChange={(event) => handleFieldChange("message", event.target.value)}
          placeholder="Tell me about your project, role, or idea..."
          className={cn(inputClass, "resize-none")}
        />
      </div>

      {errorText && (
        <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
          {errorText}
        </p>
      )}

      {statusNote && !errorText && (
        <p role="status" className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
          {statusNote}
        </p>
      )}

      <div className="pt-1">
        <FoldSend
          onSend={handleSend}
          label="Send message"
          pendingLabel="Sending"
          successLabel="Sent"
          retryLabel="Try again"
          background={safeIsDark ? "#ec4899" : "#be185d"}
          color="#ffffff"
          successColor={safeIsDark ? "#10b981" : "#059669"}
          errorColor="#e11d48"
          foldDuration={480}
          flightDuration={570}
          resetDelay={1700}
        />
      </div>
    </form>
  );
};
