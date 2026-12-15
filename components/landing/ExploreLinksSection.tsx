import Link from "next/link";
import { EXPLORE_LINKS } from "@/lib/data/landing";

export default function ExploreLinksSection() {
  return (
    <section className="explore" aria-labelledby="explore-h">
      <div className="dw">
        <h2 id="explore-h">Keep exploring</h2>
        <ul>
          {EXPLORE_LINKS.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>
                {item.label}
                <small>{item.description}</small>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
