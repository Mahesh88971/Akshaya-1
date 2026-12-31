import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes } from "react";

import {
  enquiryErrors,
  enquirySchema,
  serviceOptions,
  TRAP,
  type EnquiryErrors,
  type EnquiryField,
} from "@/lib/enquiry";
import { Button, WhatsApp } from "./parts";

export type Role = "business" | "creative";

interface Props {
  role: Role;
  onRole: (role: Role) => void;
  chosen: string[];
  onChosen: (chosen: string[]) => void;
}

type Failure = "failed" | "too-many";

const failures: Record<Failure, string> = {
  failed: "Something went wrong while submitting your brief. Please try again.",
  "too-many": "You have sent several briefs in a short time. Please try again in a few minutes.",
};

/** Longer than the server waits for the email provider, so its answer arrives first. */
const PATIENCE = 20_000;

/** The fields in the order they appear, to move to the first one that needs attention. */
const order: EnquiryField[] = [
  "name",
  "email",
  "phone",
  "company",
  "location",
  "services",
  "budget",
  "timeline",
  "message",
];

export function EnquiryForm({ role, onRole, chosen, onChosen }: Props) {
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sent, setSent] = useState(false);
  const [failure, setFailure] = useState<Failure | null>(null);
  const [busy, setBusy] = useState(false);
  const sending = useRef(false);
  const note = useRef<HTMLDivElement>(null);
  const business = role === "business";

  useEffect(() => {
    if (sent) note.current?.focus();
  }, [sent]);

  const toggle = (title: string) => {
    onChosen(chosen.includes(title) ? chosen.filter((t) => t !== title) : [...chosen, title]);
    setErrors(({ services: _, ...rest }) => rest);
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) ?? "");

    const refuse = (found: EnquiryErrors) => {
      setErrors(found);
      const first = order.find((key) => found[key]);
      if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    };

    setFailure(null);
    const checked = enquirySchema.safeParse({
      role,
      name: read("name"),
      email: read("email"),
      phone: read("phone"),
      company: read("company"),
      location: read("location"),
      services: serviceOptions.filter((title) => chosen.includes(title)),
      budget: read("budget"),
      timeline: read("timeline"),
      message: read("message"),
    });
    if (!checked.success) {
      refuse(enquiryErrors(checked.error));
      return;
    }
    setErrors({});

    sending.current = true;
    setBusy(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...checked.data, [TRAP]: read(TRAP) }),
        signal: AbortSignal.timeout(PATIENCE),
      });
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        fields?: EnquiryErrors;
      } | null;
      if (response.ok && result?.ok) {
        form.reset();
        onChosen([]);
        setSent(true);
      } else if (result?.fields) {
        refuse(result.fields);
      } else {
        setFailure(response.status === 429 ? "too-many" : "failed");
      }
    } catch {
      setFailure("failed");
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }

  const problem = (key: EnquiryField) =>
    errors[key] && (
      <p className="field-error" id={`enquiry-${key}-error`}>
        {errors[key]}
      </p>
    );
  const field = (key: EnquiryField, label: string, rest: InputHTMLAttributes<HTMLInputElement>) => (
    <div className="field">
      <input
        id={`enquiry-${key}`}
        name={key}
        placeholder=" "
        {...rest}
        {...(errors[key] && { "aria-invalid": true, "aria-describedby": `enquiry-${key}-error` })}
      />
      <label htmlFor={`enquiry-${key}`}>{label}</label>
      {problem(key)}
    </div>
  );

  return (
    <div className="enquiry">
      <form
        noValidate
        onSubmit={submit}
        inert={sent}
        aria-busy={busy}
        className={sent ? "is-away" : undefined}
      >
        <fieldset className="switch">
          <legend className="sr">I am</legend>
          {(["business", "creative"] as const).map((value) => (
            <label key={value}>
              <input
                type="radio"
                name="role"
                checked={role === value}
                onChange={() => {
                  onRole(value);
                  setErrors({});
                }}
              />
              <span>{value === "business" ? "I have a project" : "I am a creative"}</span>
            </label>
          ))}
        </fieldset>
        <div className="pair">
          {field("name", "Your name", { autoComplete: "name", required: true })}
          {field("email", "Email", { type: "email", autoComplete: "email", required: true })}
          {field("phone", "Phone (optional)", { type: "tel", autoComplete: "tel" })}
          {field("location", "Location (optional)", { autoComplete: "address-level2" })}
        </div>
        {business &&
          field("company", "Company or organisation (optional)", { autoComplete: "organization" })}
        <fieldset
          className="chips"
          aria-describedby={errors.services ? "enquiry-services-error" : undefined}
        >
          <legend>
            {business
              ? "What would you like to create? Choose all that apply."
              : "What do you do? Choose all that apply."}
          </legend>
          {serviceOptions.map((title) => (
            <label key={title}>
              <input
                type="checkbox"
                name="services"
                value={title}
                checked={chosen.includes(title)}
                onChange={() => toggle(title)}
              />
              <span>{title}</span>
            </label>
          ))}
          {problem("services")}
        </fieldset>
        {business && (
          <div className="pair">
            {field("budget", "Budget (optional)", {})}
            {field("timeline", "Timeline (optional)", {})}
          </div>
        )}
        <div className="field">
          <textarea
            id="enquiry-message"
            name="message"
            rows={4}
            placeholder=" "
            required
            {...(errors.message && {
              "aria-invalid": true,
              "aria-describedby": "enquiry-message-error",
            })}
          />
          <label htmlFor="enquiry-message">
            {business ? "Tell us about your idea" : "Tell us about your work"}
          </label>
          {problem("message")}
        </div>
        <div className="sr" aria-hidden="true">
          <label htmlFor="enquiry-trap">Leave this empty</label>
          <input id="enquiry-trap" name={TRAP} tabIndex={-1} autoComplete="off" />
        </div>
        <div className="form-end">
          <div role="alert">{failure && <p className="form-failure">{failures[failure]}</p>}</div>
          <Button type="submit" disabled={busy} busy={busy}>
            {busy ? "Sending Your Brief..." : business ? "Send Your Brief" : "Introduce Yourself"}
          </Button>
          <WhatsApp />
        </div>
      </form>

      {sent && (
        <div className="outcome" ref={note} tabIndex={-1} role="status">
          <svg viewBox="0 0 120 60" aria-hidden="true">
            <path d="M4 34C24 10 40 54 60 34S96 14 116 30" pathLength={1} />
          </svg>
          <h3>Thank you.</h3>
          <p>Your brief has been submitted successfully. Our team will get back to you shortly.</p>
          <div className="outcome-actions">
            <button type="button" className="text-link" onClick={() => setSent(false)}>
              Send another brief
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
