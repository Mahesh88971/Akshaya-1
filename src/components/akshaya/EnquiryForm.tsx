import { useEffect, useRef, useState, type FormEvent } from "react";

import { contact, services } from "./content";
import { Button } from "./parts";

export type Role = "business" | "creative";

interface Props {
  role: Role;
  onRole: (role: Role) => void;
  chosen: string[];
  onChosen: (chosen: string[]) => void;
}

type Outcome = "sent" | "mail" | "offline" | "failed";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const outcomes: Record<Outcome, { title: string; text: string }> = {
  sent: {
    title: "Thank you. Your message is with us.",
    text: "We will read it carefully and reply to the email address you gave.",
  },
  mail: {
    title: "Your message is ready to send.",
    text: "We have opened it in your email app. Press send there and it will reach us.",
  },
  offline: {
    title: "Your brief is written, but not sent.",
    text: "Online enquiries are not open yet. Copy your brief to keep it safe.",
  },
  failed: {
    title: "That did not go through.",
    text: "Nothing you wrote has been lost. Check your connection and try again, or copy your brief.",
  },
};

export function EnquiryForm({ role, onRole, chosen, onChosen }: Props) {
  const [errors, setErrors] = useState<Errors>({});
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [brief, setBrief] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const note = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (outcome) note.current?.focus();
  }, [outcome]);

  const toggle = (title: string) =>
    onChosen(chosen.includes(title) ? chosen.filter((t) => t !== title) : [...chosen, title]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    const name = read("name");
    const email = read("email");
    const phone = read("phone");
    const message = read("message");

    const found: Errors = {};
    if (!name) found.name = "Please tell us your name.";
    if (!/^\S+@\S+\.\S+$/.test(email))
      found.email = "Please enter an email address we can reply to.";
    if (!message)
      found.message =
        role === "business"
          ? "A sentence or two about your idea is enough."
          : "A sentence or two about your work is enough.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const details = [
      `From: ${name} (${role === "business" ? "business" : "creative professional"})`,
      `Email: ${email}`,
      phone && `Phone: ${phone}`,
      chosen.length > 0 && `Services: ${chosen.join(", ")}`,
    ].filter(Boolean);
    const text = `${details.join("\n")}\n\n${message}`;
    setBrief(text);

    if (contact.endpoint) {
      setBusy(true);
      try {
        const response = await fetch(contact.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ role, name, email, phone, services: chosen, message }),
        });
        setOutcome(response.ok ? "sent" : "failed");
      } catch {
        setOutcome("failed");
      } finally {
        setBusy(false);
      }
    } else if (contact.email) {
      const subject = role === "business" ? "New project enquiry" : "Joining the creative network";
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
      setOutcome("mail");
    } else {
      setOutcome("offline");
    }
  }

  const describe = (key: keyof Errors) =>
    errors[key] ? { "aria-invalid": true, "aria-describedby": `enquiry-${key}-error` } : {};
  const problem = (key: keyof Errors) =>
    errors[key] && (
      <p className="field-error" id={`enquiry-${key}-error`}>
        {errors[key]}
      </p>
    );

  return (
    <div className="enquiry">
      <form
        noValidate
        onSubmit={submit}
        inert={outcome !== null}
        className={outcome ? "is-away" : undefined}
      >
        <fieldset className="switch">
          <legend className="sr">I am</legend>
          {(["business", "creative"] as const).map((value) => (
            <label key={value}>
              <input
                type="radio"
                name="role"
                checked={role === value}
                onChange={() => onRole(value)}
              />
              <span>{value === "business" ? "I have a project" : "I am a creative"}</span>
            </label>
          ))}
        </fieldset>
        <div className="pair">
          <div className="field">
            <input
              id="enquiry-name"
              name="name"
              autoComplete="name"
              placeholder=" "
              {...describe("name")}
            />
            <label htmlFor="enquiry-name">Your name</label>
            {problem("name")}
          </div>
          <div className="field">
            <input
              id="enquiry-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder=" "
              {...describe("email")}
            />
            <label htmlFor="enquiry-email">Email</label>
            {problem("email")}
          </div>
        </div>
        <div className="field">
          <input id="enquiry-phone" name="phone" type="tel" autoComplete="tel" placeholder=" " />
          <label htmlFor="enquiry-phone">Phone, if you prefer a call</label>
        </div>
        <fieldset className="chips">
          <legend>
            {role === "business" ? "What would you like to create?" : "What do you do?"}
          </legend>
          {services.map((s) => (
            <label key={s.id}>
              <input
                type="checkbox"
                checked={chosen.includes(s.title)}
                onChange={() => toggle(s.title)}
              />
              <span>{s.title}</span>
            </label>
          ))}
        </fieldset>
        <div className="field">
          <textarea
            id="enquiry-message"
            name="message"
            rows={4}
            placeholder=" "
            {...describe("message")}
          />
          <label htmlFor="enquiry-message">
            {role === "business" ? "Tell us about your idea" : "Tell us about your work"}
          </label>
          {problem("message")}
        </div>
        <Button type="submit" disabled={busy}>
          {busy ? "Sending" : role === "business" ? "Send Your Brief" : "Introduce Yourself"}
        </Button>
      </form>

      {outcome && (
        <div className="outcome" ref={note} tabIndex={-1} role="status">
          <svg viewBox="0 0 120 60" aria-hidden="true">
            <path d="M4 34C24 10 40 54 60 34S96 14 116 30" pathLength={1} />
          </svg>
          <h3>{outcomes[outcome].title}</h3>
          <p>{outcomes[outcome].text}</p>
          <div className="outcome-actions">
            {(outcome === "offline" || outcome === "failed") && (
              <Button
                onClick={() => {
                  navigator.clipboard.writeText(brief).then(
                    () => setCopied(true),
                    () => setCopied(false),
                  );
                }}
              >
                {copied ? "Copied" : "Copy Your Brief"}
              </Button>
            )}
            <button
              type="button"
              className="text-link"
              onClick={() => {
                setOutcome(null);
                setCopied(false);
              }}
            >
              Back to the form
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
