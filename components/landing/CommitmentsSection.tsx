import { COMMITMENTS } from "@/lib/data/landing";
import Reveal from "./Reveal";

export default function CommitmentsSection() {
  return (
    <section id="commit" style={{ paddingTop: "0" }}>
      <div className="dw commit">
        <Reveal>
          <h2>Three things we will not do.</h2>
          <p className="sub">Choosing a course is a big decision. These are the lines we keep.</p>
        </Reveal>
        <Reveal as="ul" delayIndex={1} className="no">
          {COMMITMENTS.map((item) => (
            <li key={item.title}>
              <span className="x" aria-hidden="true" />
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
