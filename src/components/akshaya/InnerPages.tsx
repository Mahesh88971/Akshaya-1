import { useState, type CSSProperties, type ReactNode } from "react";

import { EnquiryForm, type Role } from "./EnquiryForm";
import { Invitation } from "./Invitation";
import { Network } from "./Network";
import { Shell } from "./Shell";
import { questions, reasons, services, steps } from "./content";
import type { ContactSearch } from "./pages";
import { ButtonLink, Photo, StepArt } from "./parts";

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

/** The opening of every inner page: a large title with one short thought beside it. */
function PageTitle({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div className="wrap page-title">
      <h1 className="display rv">{title}</h1>
      <div className="rv" style={delay(0.12)}>
        {children}
      </div>
    </div>
  );
}

export function ServicesPage() {
  return (
    <Shell>
      <PageTitle
        title={
          <>
            Creative Possibilities. <br />
            Meaningful Results.
          </>
        }
      >
        <p>
          Explore creative services designed to help your ideas take shape and your brand move
          forward.
        </p>
      </PageTitle>
      <section className="block">
        <ul className="wrap deck">
          {services.map((item) => (
            <li key={item.id} id={item.id} className={`deck-card tone-${item.id} rv`}>
              <div className="deck-art">
                <Photo name={item.id} />
              </div>
              <div className="deck-copy">
                <h2>{item.title}</h2>
                <p>{item.text}</p>
                <ul>
                  {item.includes.map((part) => (
                    <li key={part}>{part}</li>
                  ))}
                </ul>
                <ButtonLink to="/contact" search={{ service: item.id }}>
                  Start a Project
                </ButtonLink>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <Invitation />
    </Shell>
  );
}

export function HowPage() {
  return (
    <Shell>
      <PageTitle title="From Idea to Execution.">
        <p>Three clear steps take you from a first thought to finished work.</p>
      </PageTitle>
      <section className="block">
        <ol className="wrap steps">
          {steps.map((step, i) => (
            <li key={step.label} className="step rv" style={delay(i * 0.12)}>
              <StepArt step={i} />
              <div>
                <span className="step-label">{step.label}</span>
                <h2>{step.title}</h2>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="block">
        <div className="wrap rv">
          <Photo name="plan" className="wide-photo" />
        </div>
      </section>
      <Invitation />
    </Shell>
  );
}

export function NetworkPage() {
  return (
    <Shell>
      <PageTitle
        title={
          <>
            Talent Meets <br />
            Opportunity.
          </>
        }
      >
        <p>
          A creative community built around ideas, skills and collaboration. AKSHAYA brings together
          professionals who are ready to create, contribute and grow.
        </p>
        <ButtonLink to="/contact" search={{ role: "creative" }}>
          Become Part of the Network
        </ButtonLink>
      </PageTitle>
      <section className="block">
        <div className="wrap collage">
          {(["team", "camera", "sketch", "code"] as const).map((name, i) => (
            <div key={name} className="rv" style={delay(i * 0.1)}>
              <Photo name={name} eager={i === 0} />
            </div>
          ))}
        </div>
      </section>
      <section className="block">
        <div className="wrap">
          <h2 className="display rv">Every idea has its people.</h2>
          <Network />
        </div>
      </section>
      <Invitation />
    </Shell>
  );
}

const reasonIcons = [
  "M6 34C14 18 26 18 34 34M20 20A6 6 0 1 0 20 8A6 6 0 0 0 20 20",
  "M4 12C14 4 26 20 36 12M4 20C14 12 26 28 36 20M4 28C14 20 26 36 36 28",
  "M20 36C10 26 8 20 8 16A12 12 0 0 1 32 16C32 20 30 26 20 36M20 20A4 4 0 1 0 20 12A4 4 0 0 0 20 20",
  "M17 29A12 12 0 1 0 17 5A12 12 0 0 0 17 29M26 26L36 36",
  "M15 28A11 11 0 1 0 15 6A11 11 0 0 0 15 28M25 34A11 11 0 1 0 25 12A11 11 0 0 0 25 34",
  "M20 4C22 16 24 18 36 20C24 22 22 24 20 36C18 24 16 22 4 20C16 18 18 16 20 4",
];

export function AboutPage() {
  return (
    <Shell>
      <PageTitle
        title={
          <>
            Better Connections. <br />
            Better Creativity.
          </>
        }
      >
        <p>
          Great ideas deserve exceptional execution. AKSHAYA connects businesses with talented
          creative professionals to bring meaningful ideas to life.
        </p>
      </PageTitle>
      <section className="block">
        <div className="wrap about-grid">
          <div className="rv">
            <Photo name="desk" eager className="about-photo" />
          </div>
          <ul className="reasons">
            {reasons.map((item, i) => (
              <li key={item.title} className="rv" style={delay((i % 2) * 0.1)}>
                <svg viewBox="0 0 40 40" aria-hidden="true">
                  <path d={reasonIcons[i]} pathLength={1} />
                </svg>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Invitation />
    </Shell>
  );
}

export function FaqPage() {
  const [open, setOpen] = useState(0);

  return (
    <Shell>
      <PageTitle title="Good questions, clear answers.">
        <p>What businesses and creatives most often want to know before they begin.</p>
      </PageTitle>
      <section className="block">
        <div className="wrap faq">
          {questions.map((group, g) => (
            <div key={group.title} className="faq-group rv">
              <h2>{group.title}</h2>
              <ul>
                {group.items.map((item, i) => {
                  const id = g * 100 + i;
                  const shown = id === open;
                  return (
                    <li key={item.question} className={shown ? "is-open" : undefined}>
                      <h3>
                        <button
                          type="button"
                          aria-expanded={shown}
                          aria-controls={`answer-${id}`}
                          onClick={() => setOpen(shown ? -1 : id)}
                        >
                          {item.question}
                          <i aria-hidden="true" />
                        </button>
                      </h3>
                      <div className="faq-body" id={`answer-${id}`} inert={!shown}>
                        <p>{item.answer}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <div className="faq-more rv">
            <p>Still wondering about something?</p>
            <ButtonLink to="/contact">Ask Us</ButtonLink>
          </div>
        </div>
      </section>
    </Shell>
  );
}

export function ContactPage({ role: asked, service }: ContactSearch) {
  const [role, setRole] = useState<Role>(asked ?? "business");
  const picked = services.find((item) => item.id === service);
  const [chosen, setChosen] = useState<string[]>(picked ? [picked.title] : []);
  const business = role === "business";

  return (
    <Shell>
      <section className="contact">
        <div className="wrap contact-grid">
          <div className="contact-lead">
            <h1 className="display rv">
              {business ? "Tell us what you have in mind." : "Tell us what you love to make."}
            </h1>
            <p className="rv">
              {business
                ? "A few lines are enough to begin. You do not need a finished brief, only the idea."
                : "Share a little about yourself, your craft and the kind of work you want to do more of."}
            </p>
            <div className="rv">
              <Photo name="hello" eager className="contact-photo" />
            </div>
          </div>
          <div className="contact-card rv">
            <EnquiryForm role={role} onRole={setRole} chosen={chosen} onChosen={setChosen} />
          </div>
        </div>
      </section>
    </Shell>
  );
}
