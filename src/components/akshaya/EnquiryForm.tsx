import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes } from "react";

import {
  createEnquiryMailto,
  enquiryErrors,
  enquirySchema,
  serviceOptions,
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
  const [draft, setDraft] = useState<string | null>(null);
  const note = useRef<HTMLDivElement>(null);
  const business = role === "business";

  useEffect(() => {
    if (draft) note.current?.focus();
  }, [draft]);

  const toggle = (title: string) => {
    onChosen(chosen.includes(title) ? chosen.filter((t) => t !== title) : [...chosen, title]);
    setErrors(({ services: _, ...rest }) => rest);
  };

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) ?? "");

    const refuse = (found: EnquiryErrors) => {
      setErrors(found);
      const first = order.find((key) => found[key]);
      if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    };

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
    setDraft(createEnquiryMailto(checked.data));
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
        inert={draft !== null}
        className={draft ? "is-away" : undefined}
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
        <div className="form-end">
          <Button type="submit">
            {business ? "Create Email Draft" : "Introduce Yourself by Email"}
          </Button>
          <WhatsApp />
        </div>
      </form>

      {draft && (
        <div className="outcome" ref={note} tabIndex={-1} role="status">
          <svg viewBox="0 0 120 60" aria-hidden="true">
            <path d="M4 34C24 10 40 54 60 34S96 14 116 30" pathLength={1} />
          </svg>
          <h3>Your email draft is ready.</h3>
          <p>
            Open it in your email app and press Send. Your brief has not been sent until you do.
          </p>
          <div className="outcome-actions">
            <a className="text-link" href={draft}>
              Open email draft
            </a>
            <button type="button" className="text-link" onClick={() => setDraft(null)}>
              Edit your brief
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
