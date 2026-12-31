import { useState } from "react";

import { Loop } from "./Loop";
import { services, type Service } from "./content";
import { delay } from "./motion";
import { Arrow, ButtonLink } from "./parts";

/**
 * The six services side by side, each with its own picture. Pointing at a card plays its
 * film; pressing it opens the details.
 */
export function ServiceCards({ onOpen }: { onOpen: (service: Service) => void }) {
  const [playing, setPlaying] = useState("");

  return (
    <section className="block">
      <div className="wrap section-head">
        <h2 className="display rv">Our Services</h2>
        <div className="rv" style={delay(0.1)}>
          <p>Six ways to bring your idea to life.</p>
          <ButtonLink tone="line" to="/services">
            Explore Our Services
          </ButtonLink>
        </div>
      </div>
      <ul className="service-cards">
        {services.map((service, i) => (
          <li
            key={service.id}
            className="frame on-film opens"
            style={delay((i % 3) * 0.12)}
            onPointerEnter={(event) => event.pointerType === "mouse" && setPlaying(service.id)}
            onPointerLeave={() => setPlaying("")}
          >
            <Loop name={service.film} run={playing === service.id} />
            <div className="service-words">
              <h3>
                <button type="button" aria-haspopup="dialog" onClick={() => onOpen(service)}>
                  {service.title}
                </button>
              </h3>
              <p>{service.text}</p>
            </div>
            <i className="btn-dot" aria-hidden="true">
              <Arrow />
            </i>
          </li>
        ))}
      </ul>
    </section>
  );
}
