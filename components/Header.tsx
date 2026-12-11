"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { nav } from "@/lib/site";
import { useEnquiry } from "./EnquiryProvider";

type Item = { label: string; href: string; note: string };

function Dropdown({ label, items, active }: { label: string; items: Item[]; active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, []);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => { clearTimeout(timer.current); setOpen(true); }}
      onMouseLeave={() => { timer.current = setTimeout(() => setOpen(false), 120); }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex min-h-10 items-center gap-1 whitespace-nowrap rounded-md px-2.5 text-[14.5px] font-medium transition-colors hover:text-emerald-deep ${active ? "text-navy" : "text-ink/80"}`}
      >
        {label}
        <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 pt-2">
          <ul className="w-72 rounded-xl border border-line bg-white p-2 shadow-[0_12px_32px_-12px_rgba(23,59,91,0.25)]">
            {items.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="block rounded-lg px-3 py-2.5 hover:bg-mist">
                  <span className="block text-[14.5px] font-semibold text-navy">{i.label}</span>
                  <span className="block text-[13px] text-slate">{i.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const { open } = useEnquiry();
  const is = (p: string) => pathname === p || pathname.startsWith(p + "/");

  useEffect(() => { setMenu(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menu]);

  const link = (href: string, label: string) => (
    <Link
      href={href}
      className={`inline-flex min-h-10 items-center whitespace-nowrap rounded-md px-2.5 text-[14.5px] font-medium transition-colors hover:text-emerald-deep ${is(href) ? "text-navy" : "text-ink/80"}`}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="wrap flex h-[68px] items-center justify-between gap-4">
        <Link href="/" aria-label="Home" className="shrink-0"><Logo /></Link>

        <nav className="hidden items-center lg:flex" aria-label="Main">
          <Dropdown label="Students" items={nav.students} active={is("/students")} />
          <Dropdown label="Working Professionals" items={nav.professionals} active={is("/working-professionals")} />
          <Dropdown label="Explore" items={nav.explore} active={is("/courses") || is("/universities")} />
          {link("/career-guidance", "Career Guidance")}
          {link("/about", "About Us")}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/university-partners" className="btn btn-text mr-3 whitespace-nowrap text-[14.5px] !text-navy hover:!text-emerald-deep">Partner With Us</Link>
          <button type="button" onClick={() => open()} className="btn btn-primary whitespace-nowrap">Talk to a Counsellor</button>
        </div>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-navy lg:hidden"
          aria-label={menu ? "Close menu" : "Open menu"}
          aria-expanded={menu}
          aria-controls="mobile-menu"
          onClick={() => setMenu((m) => !m)}
        >
          {menu ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
        </button>
      </div>

      {menu && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[68px] z-40 overflow-y-auto bg-white lg:hidden">
          <nav className="wrap py-4" aria-label="Mobile">
            <ul className="divide-y divide-line">
              {[
                ["Home", "/"], ["Students", "/students"], ["Working Professionals", "/working-professionals"],
                ["Explore Courses", "/courses"], ["Explore Universities", "/universities"],
                ["Career Guidance", "/career-guidance"], ["Resources", "/resources"],
                ["About Us", "/about"], ["Partner With Us", "/university-partners"], ["Contact Us", "/contact"],
              ].map(([l, h]) => (
                <li key={h}>
                  <Link href={h} className="flex min-h-14 items-center justify-between text-[17px] font-medium text-navy">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => { setMenu(false); open(); }} className="btn btn-primary mt-6 w-full">Talk to a Counsellor</button>
          </nav>
        </div>
      )}
    </header>
  );
}
