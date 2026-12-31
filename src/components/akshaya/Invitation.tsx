import { useState } from "react";

import { EnquiryForm, type Role } from "./EnquiryForm";
import { Loop } from "./Loop";
import { FormStage } from "./Stage";
import { ButtonLink } from "./parts";

/** The enquiry form with its choices, starting empty. */
function StartForm() {
  const [role, setRole] = useState<Role>("business");
  const [chosen, setChosen] = useState<string[]>([]);
  return <EnquiryForm role={role} onRole={setRole} chosen={chosen} onChosen={setChosen} />;
}

/** The closing call to action over film; with the form on the home page. */
export function Invitation({ withForm = false }: { withForm?: boolean }) {
  const words = (
    <>
      <h2 className="display rv">Have an Idea Worth Creating?</h2>
      <p className="rv">
        Let's bring the right creative minds together and make something meaningful.
      </p>
    </>
  );
  if (withForm) {
    return (
      <FormStage words={words} picture={{ film: "dance" }}>
        <StartForm />
      </FormStage>
    );
  }
  return (
    <section className="finale">
      <div className="frame on-film">
        <Loop name="film" />
        <div className="finale-copy">
          {words}
          <div className="rv">
            <ButtonLink to="/contact">Let's Start Your Project</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
