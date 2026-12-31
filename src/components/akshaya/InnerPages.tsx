import { useState, type ReactNode } from "react";

import { EnquiryForm, type Role } from "./EnquiryForm";
import { Loop } from "./Loop";
import { Invitation } from "./Invitation";
import { Network } from "./Network";
import { Shell } from "./Shell";
import { Reasons } from "./Reasons";
import { FormStage, Stage } from "./Stage";
import { StepCards } from "./StepCards";
import { questions, services, story, works } from "./content";
import { delay } from "./motion";
import type { ContactSearch } from "./pages";
import { ButtonLink, Photo } from "./parts";

export function ServicesPage() {
  return (
    <Shell>
      <Stage
        picture={{ film: "powder" }}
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
      </Stage>
      <section className="block">
        <ul className="wrap deck">
          {services.map((item) => (
            <li key={item.id} id={item.id} className="deck-card rv">
              <div className="deck-art">
                <Loop name={item.film} />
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
      <Stage picture={{ film: "draw" }} title="From Idea to Execution.">
        <p>Three clear steps take you from a first thought to finished work.</p>
      </Stage>
      <section className="block">
        <StepCards />
      </section>
      <Invitation />
    </Shell>
  );
}

export function NetworkPage() {
  return (
    <Shell>
      <Stage
        picture={{ photo: "team" }}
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
      </Stage>
      <section className="block">
        <div className="wrap collage">
          {(["video", "camera", "sketch", "code"] as const).map((name, i) => (
            <div key={name} className="rv" style={delay(i * 0.1)}>
              <Photo name={name} />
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

export function AboutPage() {
  return (
    <Shell>
      <Stage
        picture={{ photo: "camera" }}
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
      </Stage>
      <section className="block">
        <Reasons />
      </section>
      <section className="block">
        <ul className="wrap story">
          {story.map((item, i) => (
            <li key={item.title} className="rv" style={delay(i * 0.1)}>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <Invitation />
    </Shell>
  );
}

export function FaqPage() {
  const [open, setOpen] = useState(0);

  return (
    <Shell>
      <Stage picture={{ film: "dance" }} title="Good questions, clear answers.">
        <p>What businesses and creatives most often want to know before they begin.</p>
      </Stage>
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

export function WorkPage() {
  return (
    <Shell>
      <Stage picture={{ photo: "desk" }} title="Featured Work.">
        <p>Projects, reels and designs made by people who care how they turn out.</p>
      </Stage>
      <section className="block">
        <ul className="wrap works">
          {works.map((work) => (
            <li key={work.title}>
              <figure>
                <div className="opens">
                  {"film" in work ? (
                    <Loop name={work.film} />
                  ) : (
                    <Photo name={work.photo} sizes="(max-width: 819px) 94vw, 58vw" />
                  )}
                </div>
                <figcaption>
                  <strong>{work.title}</strong>
                  <span>
                    {work.kind}
                    {work.sample && " (sample)"}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>
      <Invitation />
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
      <FormStage
        picture={{ film: "wire" }}
        words={
          <>
            <h1 className="display rv">
              {business ? "Tell us what you have in mind." : "Tell us what you love to make."}
            </h1>
            <p className="rv">
              {business
                ? "A few lines are enough to begin. You do not need a finished brief, only the idea."
                : "Share a little about yourself, your craft and the kind of work you want to do more of."}
            </p>
          </>
        }
      >
        <EnquiryForm role={role} onRole={setRole} chosen={chosen} onChosen={setChosen} />
      </FormStage>
    </Shell>
  );
}
