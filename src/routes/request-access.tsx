import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";

import world from "@/assets/world-chief.webp";
import {
  sendAccessRequest,
  validateAccessRequest,
  type AccessRequest,
  type AccessRequestErrors,
} from "@/lib/access-request";
import { CONTACT_EMAIL, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/request-access")({
  head: () => ({
    meta: pageMeta(
      "Request access to ORIN",
      "Ask for ORIN, the Windows app with five AI sales agents and a built-in CRM. Tell us who you sell to and we will reply by email.",
    ),
  }),
  component: RequestAccess,
});

type FormStatus = "idle" | "sending" | "sent" | "error";

/** The order the fields appear in, so the first mistake gets focus. */
const FIELDS = ["name", "email", "company", "message"] as const;

function RequestAccess() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<AccessRequestErrors>({});
  const [sentTo, setSentTo] = useState("");

  const clearError = (field: keyof AccessRequestErrors) => {
    setErrors((current) => {
      if (!(field in current)) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const fields = new FormData(event.currentTarget);
    const values: AccessRequest = {
      name: text(fields.get("name")),
      email: text(fields.get("email")),
      company: text(fields.get("company")),
      message: text(fields.get("message")),
      website: text(fields.get("website")),
    };
    const { data, errors: found } = validateAccessRequest(values);
    setErrors(found);

    const firstInvalid = FIELDS.find((field) => found[field]);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setStatus("sending");
    try {
      await sendAccessRequest(data);
      setSentTo(data.email);
      setStatus("sent");
    } catch (error) {
      console.error("access request not sent:", error);
      setStatus("error");
    }
  };

  return (
    <main className="access">
      <div className="access-picture" aria-hidden="true">
        <img src={world} alt="" width={1792} height={1008} decoding="async" />
      </div>
      <div className="wrap access-grid">
        <header>
          <h1>Request access</h1>
          <p>Tell us who you sell to. We will reply by email about getting ORIN on your PC.</p>
        </header>

        {status === "sent" ? (
          <div className="access-done" role="status">
            <h2>We have your request</h2>
            <p>
              Our reply will go to {sentTo}. Wrong address? Write to{" "}
              <a className="inline-link" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              .
            </p>
            <Link to="/product" className="btn btn-quiet">
              See the product
            </Link>
          </div>
        ) : (
          <form noValidate className="access-form" onSubmit={handleSubmit}>
            <Field label="Name" error={errors.name} id="name">
              <input
                id="name"
                name="name"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby="name-help"
                onInput={() => clearError("name")}
              />
            </Field>
            <Field label="Work email" error={errors.email} id="email">
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby="email-help"
                onInput={() => clearError("email")}
              />
            </Field>
            <Field label="Company" error={errors.company} id="company">
              <input
                id="company"
                name="company"
                autoComplete="organization"
                aria-invalid={Boolean(errors.company)}
                aria-describedby="company-help"
                onInput={() => clearError("company")}
              />
            </Field>
            <Field
              label="What do you sell, and to whom? (optional)"
              error={errors.message}
              id="message"
            >
              <textarea
                id="message"
                name="message"
                rows={4}
                aria-invalid={Boolean(errors.message)}
                aria-describedby="message-help"
                onInput={() => clearError("message")}
              />
            </Field>
            <div className="visually-hidden" aria-hidden="true">
              <label htmlFor="website">Leave this empty</label>
              <input id="website" name="website" tabIndex={-1} autoComplete="off" />
            </div>
            {status === "error" ? (
              <p role="alert" className="form-error">
                Your request was not sent. Try again, or write to {CONTACT_EMAIL}.
              </p>
            ) : null}
            <button type="submit" className="btn" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send request"}
            </button>
            <p className="form-note">
              We use these details to answer you. Read the{" "}
              <Link to="/privacy" className="inline-link">
                privacy page
              </Link>
              .
            </p>
          </form>
        )}
      </div>
    </main>
  );
}

function text(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value : "";
}

interface FieldProps {
  id: string;
  label: string;
  error: string | undefined;
  children: ReactNode;
}

function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      <p id={`${id}-help`} className="field-error">
        {error}
      </p>
    </div>
  );
}
