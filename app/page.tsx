import type { Metadata } from "next";
import Link from "next/link";
import CallbackForm from "@/components/landing/CallbackForm";
import LandingEffects from "@/components/landing/LandingEffects";
import PartnerBand from "@/components/landing/PartnerBand";
import { site, whatsappLink } from "@/lib/site";
import "./landing.css";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | Career guidance and university admissions in India` },
  description:
    "Honest, personalised guidance for students, parents and working professionals, from your first choice of course to your admission letter.",
};

const i = (n: number) => ({ "--i": String(n) }) as React.CSSProperties;

const phoneIcon = (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
);

export default function Home() {
  return (
    <div className="dl">
      <header className="hero" id="top"><svg className="hbg" id="hbg" viewBox="0 0 1440 860" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
          <g className="hr"><path className="hb" d="M-60 690 C 250 690 330 330 650 360 S 1010 560 1260 190 S 1420 120 1520 150"/><path className="ht" d="M-60 690 C 250 690 330 330 650 360 S 1010 560 1260 190 S 1420 120 1520 150"/><path className="ha" d="M-11 -7.5 L2 0 L-11 7.5"/></g>
          <g className="hr"><path className="hb" d="M-60 250 C 190 250 250 90 520 110 S 880 270 1130 120 S 1380 40 1520 60"/><path className="ht" d="M-60 250 C 190 250 250 90 520 110 S 880 270 1130 120 S 1380 40 1520 60"/><path className="ha" d="M-11 -7.5 L2 0 L-11 7.5"/></g>
          <g className="hr"><path className="hb" d="M1500 800 C 1200 800 1080 560 820 600 S 420 700 160 470 S -20 380 -80 400"/><path className="ht" d="M1500 800 C 1200 800 1080 560 820 600 S 420 700 160 470 S -20 380 -80 400"/><path className="ha" d="M-11 -7.5 L2 0 L-11 7.5"/></g>
          <g className="hr"><path className="hb" d="M-60 520 C 200 520 300 380 520 420 S 800 600 1000 480 S 1300 360 1520 420"/><path className="ht" d="M-60 520 C 200 520 300 380 520 420 S 800 600 1000 480 S 1300 360 1520 420"/><path className="ha" d="M-11 -7.5 L2 0 L-11 7.5"/></g>
          <g className="hr"><path className="hb" d="M1500 330 C 1250 330 1150 480 930 450 S 600 330 380 400 S 80 560 -80 520"/><path className="ht" d="M1500 330 C 1250 330 1150 480 930 450 S 600 330 380 400 S 80 560 -80 520"/><path className="ha" d="M-11 -7.5 L2 0 L-11 7.5"/></g>
          <g className="hr"><path className="hb" d="M-60 800 C 260 800 420 640 700 690 S 1100 800 1520 600"/><path className="ht" d="M-60 800 C 260 800 420 640 700 690 S 1100 800 1520 600"/><path className="ha" d="M-11 -7.5 L2 0 L-11 7.5"/></g>
        </svg>
        <div className="dw">
        <h1><span className="ld" style={i(0)}>Choose the right course.</span><span className="ld" style={i(1)}>Find the right college.</span><span className="ld" style={i(2)}>Build your future.</span></h1>
        <p className="lede ld" style={i(3)}>Honest, personalised guidance for students, parents and working professionals, from your first choice of course to your admission letter.</p>
        <div className="cta ld" style={i(4)}><a className="dbtn p" href="#callback">Get career guidance <svg className="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a><button className="dbtn" type="button" id="proBtn">I am a working professional</button></div>
        <p className="fine ld" style={i(5)}>Guidance only. We never guarantee admission, jobs or salary.</p>
      
        <div className="stagebox ld" style={i(6)}>
          <div className="pw" id="pw">
            <div className="pw-bar">
              <span className="t">Your shortlist</span>
              <div className="seg" id="seg" data-p="student" role="group" aria-label="Example profile"><span className="th" aria-hidden="true"></span><button type="button" aria-pressed="true" data-p="student">Student</button><button type="button" aria-pressed="false" data-p="pro">Working professional</button></div>
              <span className="c" id="count" role="status"><b>0</b> of 6 checked</span>
            </div>
            <div className="pw-body">
              <aside className="side" aria-hidden="true"><div className="prof"><small>Example profile</small><p id="profText"></p></div><div id="list"></div></aside>
              <div className="deskarea">
                <div className="stage" id="stage"><div className="board" id="board"><div className="cards" id="cards"><svg className="route" id="route" aria-hidden="true"><path className="base" id="rbase"/><path className="prog" id="rprog"/></svg></div></div></div>
                <div className="deskfoot"><span className="hint">Select a programme to check eligibility. Move your pointer to tilt the board.</span><button className="dbtn p sm" type="button" id="run">Check all 6</button></div>
              </div>
            </div>
          </div>
          <p className="caption">Illustrative example. Institutions and programmes shown here are samples, not real listings.</p>
        </div>
      </div></header>
      
      
      <div className="used"><div className="dw">Programmes you can compare<div className="r"><span>Undergraduate</span><span>Postgraduate</span><span>Diploma</span><span>Certificate</span><span>Online</span><span>Weekend</span></div></div></div>
      
      
      <section id="teammate"><div className="dw"><div className="panel mate rv">
        <div>
          <h2>Talk it through with a counsellor, not a form.</h2>
          <p className="sub">Tell us what you are weighing up. We explain the options in plain words and say so when something is not a fit.</p>
          <ul>
            <li><span><b>Starts with you.</b> Marks, interests, budget and what your family prefers.</span></li>
            <li><span><b>Explains eligibility.</b> What each programme asks for, and what is still to confirm.</span></li>
            <li><span><b>No pressure.</b> You decide. We help you decide well.</span></li>
          </ul>
        </div>
        <div className="chat" aria-label="Sample conversation with a counsellor">
          <div className="chat-h"><svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#173B5B"/><path d="M16 24.5V8.5M9.5 15 16 8.5 22.5 15" stroke="#08C596" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>Counsellor <span>Sample conversation</span><button type="button" id="replay">Replay</button></div>
          <div className="msgs" id="msgs" aria-live="polite"></div>
          <div className="composer">Type a message<span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></span></div>
        </div>
      </div></div></section>
      
      
      <section id="how" className="story"><div className="story-track" id="track"><div className="story-pin"><div className="dw story-grid">
        <div className="story-copy">
          <h2>Tell us where you are. Leave with a shortlist.</h2>
          <div className="ask"><p className="lbl">What would you like help with?</p><p className="q" aria-hidden="true"><span id="ptxt"></span><span className="ph" id="pph">Class, stream, goals, where you would like to study</span><i className="caret" aria-hidden="true"></i></p><p className="sr">I finished Class 12 in commerce and want a career in finance. I would like to study in my home state.</p></div>
          <ol className="steps" id="steps">
            <li className="on"><b>1. Share your profile</b><span>In your own words, the way you would tell a relative.</span></li>
            <li><b>2. We narrow the options</b><span>Eligibility and preferences filter the list.</span></li>
            <li><b>3. Decide with a counsellor</b><span>Go through the shortlist together, at your pace.</span></li>
          </ol>
        </div>
        <div className="funnel-w">
          <p className="sr">Sample: sixty programmes are narrowed to three as the profile is read, using Class 12, Commerce, Finance and home state. The three that remain lead to a counsellor call.</p>
          <div className="funnel" id="funnel">
            <div className="fchips" id="fchips" aria-hidden="true"><span>Class 12</span><span>Commerce</span><span>Finance</span><span>Home state</span></div>
            <p className="fcount" aria-hidden="true"><b id="fnum">60</b> sample programmes in view</p>
            <div className="fcards" id="fcards" aria-hidden="true">
              <div className="fc"><b>B.Com (Finance)</b><small>Riverside University (demo)</small><em>Meets criteria</em></div>
              <div className="fc"><b>BBA</b><small>Lakeview Institute (demo)</small><em>Meets criteria</em></div>
              <div className="fc"><b>BA Economics</b><small>Kestrel College (demo)</small><em className="n">Confirm maths</em></div>
            </div>
            <svg className="fspine" id="fspine" aria-hidden="true"><path className="fbase" id="fsb"/><path className="fdraw" id="fsd" pathLength="1"/></svg>
            <a className="fnode" id="fnode" href="#callback"><span className="fi"><svg width="22" height="22" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 24.5V8.5M9.5 15 16 8.5 22.5 15" stroke="#08C596" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg></span><span><b>Talk it through with a counsellor</b><small>Go through the shortlist together</small></span></a>
            <canvas id="fcv" aria-hidden="true"></canvas>
          </div>
          <p className="live" id="live">Waiting for your details</p>
        </div>
      </div></div></div></section>
      
      
      <section id="help"><div className="dw">
        <h2 className="rv" style={{maxWidth: "16ch"}}>Where we help, and where we stop.</h2>
        <p className="sub rv">Six things people ask us for first. Open any row for an example.</p>
        <ul className="ledger" id="ledger">
          <li className="row rv"><button className="rh" aria-expanded="false" aria-controls="m1"><h3><span>Course and career direction</span></h3><p>Compare options against your marks, interests and goals.</p><span className="ex">Class 12 Commerce, interested in finance, management or law.</span><span className="tg" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M6 1v10M1 6h10"/></svg></span></button><div className="more" id="m1"><div><div className="box"><span>A short list of programmes, each with a plain reason</span><span>Discussed with you and your parents</span></div></div></div></li>
          <li className="row rv"><button className="rh" aria-expanded="false" aria-controls="m2"><h3><span>Eligibility checks</span></h3><p>See what each programme asks for before you apply.</p><span className="ex">Minimum marks, entrance exams, work experience.</span><span className="tg" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M6 1v10M1 6h10"/></svg></span></button><div className="more" id="m2"><div><div className="box"><span>Criteria are confirmed with the institution</span><span>Anything unclear is marked, not guessed</span></div></div></div></li>
          <li className="row rv"><button className="rh" aria-expanded="false" aria-controls="m3"><h3><span>University comparison</span></h3><p>Mode, duration, location and recognition side by side.</p><span className="ex">Full-time in your city or online alongside a job.</span><span className="tg" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M6 1v10M1 6h10"/></svg></span></button><div className="more" id="m3"><div><div className="box"><span>Fees and recognition appear only once verified</span><span>Partners are labelled clearly</span></div></div></div></li>
          <li className="row rv"><button className="rh" aria-expanded="false" aria-controls="m4"><h3><span>Application support</span></h3><p>Documents, forms and deadlines, kept in one place.</p><span className="ex">A checklist for each application you decide to make.</span><span className="tg" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M6 1v10M1 6h10"/></svg></span></button><div className="more" id="m4"><div><div className="box"><span>Document checklist per programme</span><span>Reminders before each deadline</span></div></div></div></li>
          <li className="row rv"><button className="rh" aria-expanded="false" aria-controls="m5"><h3><span>Switching or upskilling</span></h3><p>For working professionals who want to study without stopping work.</p><span className="ex">Five years in operations, aiming for management.</span><span className="tg" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M6 1v10M1 6h10"/></svg></span></button><div className="more" id="m5"><div><div className="box"><span>Online, weekend and evening formats</span><span>Compared against your work hours</span></div></div></div></li>
          <li className="row rv"><button className="rh" aria-expanded="false" aria-controls="m6"><h3><span>Straight answers</span></h3><p>If a programme is not a good fit, we tell you.</p><span className="ex">No promised outcomes, only what we can stand behind.</span><span className="tg" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M6 1v10M1 6h10"/></svg></span></button><div className="more" id="m6"><div><div className="box"><span>We explain the trade-offs of each option</span><span>The decision stays with you</span></div></div></div></li>
        </ul>
        <div className="mid rv"><p>Not sure which of these fits you? Tell us where you are and we will point you to the right one.</p><a className="dbtn p" href="#callback">Request a callback</a></div>
      </div></section>
      
      
      <section id="commit" style={{paddingTop: "0"}}><div className="dw commit">
        <div className="rv"><h2>Three things we will not do.</h2><p className="sub">Choosing a course is a big decision. These are the lines we keep.</p></div>
        <ul className="no rv">
          <li><span className="x" aria-hidden="true"></span><div><h3>Promise admission, a job or a salary.</h3><p>We can guide and explain. Outcomes depend on you and on the institution, so we do not guarantee them.</p></div></li>
          <li><span className="x" aria-hidden="true"></span><div><h3>Call an institution a partner when it is not.</h3><p>The Official Partner label is used only where a partnership is confirmed. Every other listing says it is for information.</p></div></li>
          <li><span className="x" aria-hidden="true"></span><div><h3>Show a fee, ranking or placement figure we have not verified.</h3><p>If we cannot confirm a number, we leave it out rather than fill the space.</p></div></li>
        </ul>
      </div></section>
      
      
      <PartnerBand />
      <section id="faq"><div className="dw faq">
        <h2 className="rv">Questions</h2>
        <div className="rv"><details open><summary>Will you guarantee me admission?</summary><p>No. We help you choose and apply well, but admission is decided by the institution. Be careful of anyone who promises it.</p></details>
        <details><summary>Which programmes can I compare?</summary><p>Undergraduate, postgraduate, diploma and certificate programmes, in full-time, online, weekend and evening formats.</p></details>
        <details><summary>I work full time. Can I still study?</summary><p>Often yes. Many programmes run online or on weekends. We compare formats against your working hours before suggesting any.</p></details>
        <details><summary>How does the callback work?</summary><p>Leave your name and mobile number and choose a time. A counsellor calls you then. We only call after you have agreed to be contacted.</p></details>
        <details><summary>What happens to my details?</summary><p>They are used to contact you about counselling. The privacy policy explains how they are handled and how to ask us to remove them.</p></details></div>
      </div></section>
      
      

      <section className="close" id="callback">
        <div className="dw">
          <div className="cg">
            <div className="rv">
              <h2>Start with a conversation.</h2>
              <p className="sub">Leave your number and a counsellor will call you back at a time that suits you.</p>
              <div className="direct">
                <p>Prefer to talk now?</p>
                <div className="drow">
                  <a className="dbtn" href={`tel:${site.phoneHref}`}>{phoneIcon}Call {site.phone}</a>
                  <a className="dbtn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" /></svg>Message on WhatsApp
                  </a>
                </div>
                <p className="dnote">Placeholder numbers. Add the real number and calling hours before launch.</p>
              </div>
            </div>
            <div className="formcard rv"><CallbackForm /></div>
          </div>
        </div>
        <svg className="route-big" id="rbig" viewBox="0 0 1440 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path className="base" d="M-40 236 C 300 236 400 60 720 96 S 1140 220 1500 60" />
          <path className="draw" id="rdraw" d="M-40 236 C 300 236 400 60 720 96 S 1140 220 1500 60" />
          <path className="rtip" id="rtip" d="M-24 -16 L4 0 L-24 16" />
        </svg>
      </section>

      <section className="explore" aria-labelledby="explore-h">
        <div className="dw">
          <h2 id="explore-h">Keep exploring</h2>
          <ul>
            <li><Link href="/courses">Courses<small>Search and filter programmes</small></Link></li>
            <li><Link href="/universities">Universities<small>Institution directory</small></Link></li>
            <li><Link href="/students">For students<small>Class 10, Class 12, UG and PG</small></Link></li>
            <li><Link href="/working-professionals">For working professionals<small>Grow, switch or upskill</small></Link></li>
            <li><Link href="/career-guidance">Career guidance<small>How a counsellor helps</small></Link></li>
          </ul>
        </div>
      </section>

      <button className="mpause" id="mpause" type="button" aria-pressed="false" aria-label="Pause animations">
        <svg className="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12" /></svg>
        <svg className="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5z" /></svg>
      </button>
      <div id="toast" role="status" aria-live="polite" />
      <LandingEffects />
    </div>
  );
}
