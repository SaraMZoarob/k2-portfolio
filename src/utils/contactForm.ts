export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export type ContactFormField = keyof ContactFormValues;

export function createEmptyContactForm(): ContactFormValues {
  return {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  };
}

export function updateContactField(
  values: ContactFormValues,
  field: ContactFormField,
  value: string,
): ContactFormValues {
  return { ...values, [field]: value };
}

export type ContactSubmissionResult =
  | { success: true }
  | { success: false; error: string };

export async function submitContactForm(
  values: ContactFormValues,
): Promise<ContactSubmissionResult> {
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
    const result: unknown = await response.json();

    if (!response.ok) {
      const error =
        result &&
        typeof result === 'object' &&
        'error' in result &&
        typeof result.error === 'string'
          ? result.error
          : 'Your message could not be sent. Please try again later.';
      return { success: false, error };
    }

    if (
      !result ||
      typeof result !== 'object' ||
      !('success' in result) ||
      result.success !== true
    ) {
      return {
        success: false,
        error: 'We received an unexpected response. Please try again.',
      };
    }

    return { success: true };
  } catch {
    return {
      success: false,
      error:
        'We could not reach the email service. Please try again or email us directly.',
    };
  }
}
