import { talent } from "./content";
import { delay } from "./motion";
import { ButtonLink, Photo } from "./parts";

/** The kinds of people in the network, all in view together. */
export function Crafts() {
  return (
    <section className="block">
      <div className="wrap section-head">
        <h2 className="display rv">Every idea has its people.</h2>
        <div className="rv" style={delay(0.1)}>
          <p>A creative community of professionals who are ready to create, contribute and grow.</p>
          <ButtonLink tone="line" to="/network">
            Explore Our Creative Network
          </ButtonLink>
        </div>
      </div>
      <ul className="people">
        {talent.map((item, i) => (
          <li key={item.craft}>
            <div className="opens" style={delay(i * 0.09)}>
              <Photo name={item.photo} sizes="(max-width: 819px) 80vw, 45vw" />
            </div>
            <h3>{item.craft}</h3>
            <p>{item.skills.join(", ")}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
