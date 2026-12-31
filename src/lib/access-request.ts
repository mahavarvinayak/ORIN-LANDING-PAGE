/** Where a filled request form is posted. Web3Forms emails each submission to hello@thepilab.in. */
const FORM_ENDPOINT = "https://api.web3forms.com/submit";

/** The fields the request form asks for. `website` is a honeypot people never see. */
export interface AccessRequest {
  name: string;
  email: string;
  company: string;
  message: string;
  website: string;
}

export type AccessRequestErrors = Partial<Record<keyof AccessRequest, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const EMPTY_ACCESS_REQUEST: AccessRequest = {
  name: "",
  email: "",
  company: "",
  message: "",
  website: "",
};

/** Trims what the visitor typed and returns the message to show under each field, if any. */
export function validateAccessRequest(values: AccessRequest): {
  data: AccessRequest;
  errors: AccessRequestErrors;
} {
  const data: AccessRequest = {
    name: values.name.trim(),
    email: values.email.trim(),
    company: values.company.trim(),
    message: values.message.trim(),
    website: values.website,
  };
  const errors: AccessRequestErrors = {};

  if (!data.name) errors.name = "Enter your name.";
  else if (data.name.length > 120) errors.name = "Use 120 characters or fewer.";

  if (data.email.length > 254 || !EMAIL_PATTERN.test(data.email)) {
    errors.email = "Enter an email address we can reply to.";
  }

  if (!data.company) errors.company = "Enter your company.";
  else if (data.company.length > 160) errors.company = "Use 160 characters or fewer.";

  if (data.message.length > 2000) errors.message = "Use 2,000 characters or fewer.";

  return { data, errors };
}

/**
 * Sends the request from the visitor's browser straight to the form service, which forwards it
 * to hello@thepilab.in. The access key is public by design: Web3Forms ties it to one inbox.
 */
export async function sendAccessRequest(values: AccessRequest): Promise<void> {
  // A bot that fills the hidden field gets the same success screen, and nothing is sent.
  if (values.website) return;

  const accessKey: unknown = import.meta.env["VITE_WEB3FORMS_ACCESS_KEY"];
  if (typeof accessKey !== "string" || accessKey.length === 0) {
    throw new Error("Missing VITE_WEB3FORMS_ACCESS_KEY");
  }

  const response = await fetch(FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: accessKey,
      subject: "New ORIN access request",
      from_name: "ORIN website",
      replyto: values.email,
      name: values.name,
      email: values.email,
      company: values.company,
      message: values.message || "(no message)",
      botcheck: false,
    }),
    signal: AbortSignal.timeout(20_000),
  });

  if (!response.ok) throw new Error(`Access request failed with status ${response.status}`);
  const result: unknown = await response.json();
  if (!isAccepted(result)) throw new Error("Access request was not accepted");
}

function isAccepted(payload: unknown): boolean {
  return typeof payload === "object" && payload !== null && "success" in payload && payload.success === true;
}
