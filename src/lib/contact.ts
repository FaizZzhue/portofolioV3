export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export const INITIAL_CONTACT_VALUES: ContactFormValues = {
  name: "",
  email: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateContactForm = (values: ContactFormValues): string | null => {
  if (!values.name.trim() || !values.email.trim() || !values.message.trim()) {
    return "Please fill in your name, email, and message.";
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    return "Please enter a valid email address.";
  }
  return null;
};

export const buildContactMailtoHref = (values: ContactFormValues, recipientEmail: string): string => {
  const subject = encodeURIComponent(`Portfolio Inquiry from ${values.name.trim()}`);
  const body = encodeURIComponent(
    `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
  );
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
};
