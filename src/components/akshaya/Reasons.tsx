import { useRef, useState } from "react";

import { reasons } from "./content";
import { Photo } from "./parts";

/** The reasons as one large list; on a computer a photograph follows the pointer over it. */
export function Reasons({ heading: Heading = "h2" }: { heading?: "h2" | "h3" }) {
  const [active, setActive] = useState(-1);
  const card = useRef<HTMLDivElement>(null);

  return (
    <div
      className="reasons wrap"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        card.current?.style.setProperty("--x", `${event.clientX - box.left}px`);
        card.current?.style.setProperty("--y", `${event.clientY - box.top}px`);
      }}
      onPointerLeave={() => setActive(-1)}
    >
      <ul>
        {reasons.map((item, i) => (
          <li
            key={item.title}
            className="rv"
            onPointerEnter={(event) => event.pointerType === "mouse" && setActive(i)}
          >
            <Heading>{item.title}</Heading>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
      <div
        className={active < 0 ? "reason-card" : "reason-card is-on"}
        ref={card}
        aria-hidden="true"
      >
        {reasons.map((item, i) => (
          <div key={item.title} className={i === active ? "is-on" : undefined}>
            <Photo name={item.photo} sizes="24vw" />
          </div>
        ))}
      </div>
    </div>
  );
}
