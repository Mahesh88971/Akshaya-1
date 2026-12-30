import { useState, type CSSProperties } from "react";

import { crafts, opportunities } from "./content";

/** One thread colour for each craft, light enough to carry dark text. */
const threads = ["#f2a000", "#f58ab5", "#8fcb6c", "#8cc6f0", "#ffd57f", "#f7bfd6"];
const thread = (craft = 0) => ({ "--thread": threads[craft] }) as CSSProperties;

const ROW = 100;
const HEIGHT = ROW * opportunities.length;
const middle = (i: number) => ROW * i + ROW / 2;

/** Three parallel hairlines that gather in the centre, then part again. */
function strandPath(from: number, to: number, offset: number): string {
  const a = middle(from) + offset * 7;
  const b = middle(to) + offset * 7;
  const waist = HEIGHT / 2 + (from - 2.5) * 13 + offset * 4;
  return `M0 ${a}C150 ${a} 190 ${waist} 300 ${waist}S450 ${b} 600 ${b}`;
}

/** Opportunities on one side, crafts on the other, joined by flowing strands. */
export function Network() {
  const [active, setActive] = useState(0);
  const activeCraft = opportunities[active]?.craft;

  return (
    <div className="network rv">
      <ul className="network-side" aria-label="Opportunities">
        {opportunities.map((item, i) => (
          <li key={item.text} style={thread(item.craft)}>
            <button
              type="button"
              aria-pressed={i === active}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              {item.text}
              <span className="network-match">{crafts[item.craft]}</span>
            </button>
          </li>
        ))}
      </ul>
      <svg
        className="network-weave"
        viewBox={`0 0 600 ${HEIGHT}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {[...opportunities.keys()]
          .sort((a, b) => Number(a === active) - Number(b === active))
          .map((i) => (
            <g
              key={i}
              className={i === active ? "is-active" : undefined}
              style={thread(opportunities[i]?.craft)}
            >
              {[-1, 0, 1].map((offset) => (
                <path
                  key={offset}
                  d={strandPath(i, opportunities[i]?.craft ?? 0, offset)}
                  pathLength={1}
                />
              ))}
            </g>
          ))}
      </svg>
      <ul className="network-side network-crafts" aria-label="Creative professionals">
        {crafts.map((craft, i) => (
          <li key={craft} style={thread(i)}>
            <button
              type="button"
              aria-pressed={i === activeCraft}
              onPointerEnter={() => setActive(opportunities.findIndex((o) => o.craft === i))}
              onFocus={() => setActive(opportunities.findIndex((o) => o.craft === i))}
              onClick={() => setActive(opportunities.findIndex((o) => o.craft === i))}
            >
              {craft}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
