import { HERO_HEADLINES } from "@/lib/data/landing";
import HeroRoutesSvg from "./HeroRoutesSvg";
import { HeroProButton } from "./HeroProButton";
import HeroQuickSearch from "./HeroQuickSearch";
import ShortlistBoard from "./ShortlistBoard";

const staggerStyle = (index: number) => ({ "--i": String(index) }) as React.CSSProperties;

export default function HeroSection() {
  return (
    <header className="hero" id="top">
      <HeroRoutesSvg />
      <div className="dw">
        <h1>
          {HERO_HEADLINES.map((line, idx) => (
            <span key={line} className="ld" style={staggerStyle(idx)}>
              {line}
            </span>
          ))}
        </h1>
        <p className="lede ld" style={staggerStyle(3)}>
          Honest, personalised guidance for students, parents and working professionals, from your first choice of course to your admission letter.
        </p>
        <div className="cta ld" style={staggerStyle(4)}>
          <a className="dbtn p" href="#callback">
            Get career guidance{" "}
            <svg className="ar" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <HeroProButton />
        </div>
        <p className="fine ld" style={staggerStyle(5)}>
          Guidance only. We never guarantee admission, jobs or salary.
        </p>

        <HeroQuickSearch />
        <ShortlistBoard />
      </div>
    </header>
  );
}
