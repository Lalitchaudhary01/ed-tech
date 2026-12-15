import WhatsAppLink from "@/components/privacy/WhatsAppLink";
import { site } from "@/lib/site";
import CallbackForm from "./CallbackForm";
import ClosingRouteSvg from "./ClosingRouteSvg";
import Reveal from "./Reveal";

export default function CallbackSection() {
  return (
    <section className="close" id="callback">
      <div className="dw">
        <div className="cg">
          <Reveal>
            <h2>Start with a conversation.</h2>
            <p className="sub">Leave your number and a counsellor will call you back at a time that suits you.</p>
            <div className="direct">
              <p>Prefer to talk now?</p>
              <div className="drow">
                <a className="dbtn" href={`tel:${site.phoneHref}`}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                  </svg>
                  Call {site.phone}
                </a>
                <WhatsAppLink location="landing_callback" className="dbtn">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 5h16v11H9l-5 4z" />
                  </svg>
                  Message on WhatsApp
                </WhatsAppLink>
              </div>
              <p className="dnote">Placeholder numbers. Add the real number and calling hours before launch.</p>
            </div>
          </Reveal>
          <Reveal delayIndex={1} className="formcard">
            <CallbackForm />
          </Reveal>
        </div>
      </div>
      <ClosingRouteSvg />
    </section>
  );
}
