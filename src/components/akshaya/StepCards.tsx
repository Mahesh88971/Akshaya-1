import type { CSSProperties } from "react";

import { Loop } from "./Loop";
import { steps } from "./content";
import { Photo } from "./parts";

/** The three steps as large cards that settle on top of one another. */
export function StepCards({ heading: Heading = "h2" }: { heading?: "h2" | "h3" }) {
  return (
    <ol className="steps">
      {steps.map((step, i) => (
        <li
          key={step.word}
          className={step.photo ? undefined : "on-film"}
          style={{ "--i": i } as CSSProperties}
        >
          <div className="step-media">
            {step.photo ? (
              <Photo name={step.photo} sizes="(max-width: 819px) 90vw, 46vw" />
            ) : (
              <Loop name="dance" />
            )}
          </div>
          <div className="step-copy">
            <div>
              <Heading>{step.title}</Heading>
              <p>{step.text}</p>
            </div>
            <span className="step-word">{step.word}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}
