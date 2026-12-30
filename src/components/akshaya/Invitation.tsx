import { useEffect, useRef } from "react";

import { prefersStill } from "./motion";
import { ButtonLink } from "./parts";
import { createWater, trailRipples } from "./water";

/** The closing call to action, over the same water as the opening. */
export function Invitation() {
  const area = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvas.current || !area.current) return;
    const still = prefersStill();
    const water = createWater(
      canvas.current,
      { ox: 0, oy: -0.32, angle: 0.05, scale: 1.05, flow: 6, pool: -1, strands: 0 },
      { still },
    );
    if (!water) return;
    const stopTrail = still ? undefined : trailRipples(area.current, water);
    return () => {
      stopTrail?.();
      water.destroy();
    };
  }, []);

  return (
    <section className="finale" ref={area}>
      <canvas className="water" ref={canvas} aria-hidden="true" />
      <div className="wrap finale-copy">
        <h2 className="display rv">Have an Idea Worth Creating?</h2>
        <p className="rv">
          Let's bring the right creative minds together and make something meaningful.
        </p>
        <div className="rv">
          <ButtonLink to="/contact">Let's Start Your Project</ButtonLink>
        </div>
      </div>
    </section>
  );
}
