import { COUNSELLOR_FEATURES } from "@/lib/data/landing";
import CounsellorChat from "./CounsellorChat";
import Reveal from "./Reveal";

export default function CounsellorSection() {
  return (
    <section id="teammate">
      <div className="dw">
        <Reveal className="panel mate">
          <div>
            <h2>Talk it through with a counsellor, not a form.</h2>
            <p className="sub">
              Tell us what you are weighing up. We explain the options in plain words and say so when something is not a fit.
            </p>
            <ul>
              {COUNSELLOR_FEATURES.map((f) => (
                <li key={f.title}>
                  <span>
                    <b>{f.title}</b> {f.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <CounsellorChat />
        </Reveal>
      </div>
    </section>
  );
}
