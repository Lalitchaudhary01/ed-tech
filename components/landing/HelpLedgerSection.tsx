import { LEDGER_ROWS } from "@/lib/data/landing";
import HelpLedger from "./HelpLedger";
import Reveal from "./Reveal";

export default function HelpLedgerSection() {
  return (
    <section id="help">
      <div className="dw">
        <Reveal as="h2" style={{ maxWidth: "16ch" }}>
          Where we help, and where we stop.
        </Reveal>
        <Reveal as="p" delayIndex={1} className="sub">
          Six things people ask us for first. Open any row for an example.
        </Reveal>

        <HelpLedger rows={LEDGER_ROWS} />

        <Reveal className="mid">
          <p>Not sure which of these fits you? Tell us where you are and we will point you to the right one.</p>
          <a className="dbtn p" href="#callback">
            Request a callback
          </a>
        </Reveal>
      </div>
    </section>
  );
}
