"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { disciplines } from "@/lib/data/categories";
import { nav } from "@/lib/site";
import { useEnquiry } from "@/components/forms/EnquiryProvider";
import SearchDialog from "@/components/directory/SearchDialog";

type NavItem = { label: string; href: string; note: string };

const MOBILE_LINKS: ReadonlyArray<[string, string]> = [
  ["Home", "/"],
  ["Students", "/students"],
  ["Working Professionals", "/working-professionals"],
  ["Explore Courses", "/courses"],
  ["Explore Universities", "/universities"],
  ["Compare Side by Side", "/compare"],
  ["Career Guidance", "/career-guidance"],
  ["Resources", "/resources"],
  ["About Us", "/about"],
  ["Partner With Us", "/university-partners"],
  ["Contact Us", "/contact"],
];

function Dropdown({
  label,
  items,
  active,
  showDisciplines = false,
}: {
  label: string;
  items: NavItem[];
  active: boolean;
  showDisciplines?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => {
        clearTimeout(timer.current);
        setOpen(true);
      }}
      onMouseLeave={() => {
        timer.current = setTimeout(() => setOpen(false), 120);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex min-h-10 items-center gap-1 whitespace-nowrap rounded-md px-2 text-[13.5px] font-medium transition-colors hover:text-emerald-deep xl:px-2.5 xl:text-[14.5px] ${active ? "text-navy" : "text-ink/80"}`}
      >
        {label}
        <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 pt-2">
          <div
            className={`rounded-xl border border-line bg-white p-2 shadow-[0_12px_32px_-12px_rgba(23,59,91,0.25)] ${
              showDisciplines ? "grid w-[520px] grid-cols-[1.1fr_1fr] gap-2 p-3" : "w-72"
            }`}
          >
            <ul>
              {items.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="block rounded-lg px-3 py-2.5 hover:bg-mist">
                    <span className="block text-[14.5px] font-semibold text-navy">{i.label}</span>
                    <span className="block text-[13px] text-slate">{i.note}</span>
                  </Link>
                </li>
              ))}
            </ul>
            {showDisciplines && (
              <div className="border-l border-line pl-3">
                <p className="px-2 pb-1.5 pt-1 text-xs font-semibold uppercase tracking-wider text-slate">
                  By discipline
                </p>
                <ul className="space-y-0.5">
                  {disciplines.slice(0, 6).map((d) => (
                    <li key={d.slug}>
                      <Link
                        href={`/courses?discipline=${d.slug}`}
                        className="block rounded-md px-2 py-1.5 text-[13.5px] font-medium text-ink/85 hover:bg-mist hover:text-emerald-deep"
                      >
                        {d.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const { open } = useEnquiry();
  const is = (p: string) => pathname === p || pathname.startsWith(p + "/");

  useEffect(() => {
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    const onShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", onShortcut);
    return () => document.removeEventListener("keydown", onShortcut);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    if (!menu) return () => { document.body.style.overflow = ""; };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  const link = (href: string, label: string) => (
    <Link
      href={href}
      className={`inline-flex min-h-10 items-center whitespace-nowrap rounded-md px-2 text-[13.5px] font-medium transition-colors hover:text-emerald-deep xl:px-2.5 xl:text-[14.5px] ${is(href) ? "text-navy" : "text-ink/80"}`}
    >
      {label}
    </Link>
  );

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="wrap flex h-[68px] items-center justify-between gap-4">
          <Link href="/" aria-label="Home" className="shrink-0">
            <Logo />
          </Link>

          <nav className="hidden items-center lg:flex" aria-label="Main">
            <Dropdown label="Students" items={nav.students} active={is("/students")} />
            <Dropdown label="Working Professionals" items={nav.professionals} active={is("/working-professionals")} />
            <Dropdown
              label="Explore"
              items={nav.explore}
              active={is("/courses") || is("/universities") || is("/compare") || is("/resources")}
              showDisciplines
            />
            {link("/career-guidance", "Career Guidance")}
            {link("/about", "About Us")}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search courses, universities and guides"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-mist/60 px-3 text-[13.5px] text-slate transition-colors hover:border-navy/40 hover:text-navy"
            >
              <Search size={15} aria-hidden="true" />
              <span className="hidden xl:inline">Search</span>
              <kbd className="hidden rounded border border-line bg-white px-1.5 py-0.5 text-[11px] font-medium text-slate xl:inline">
                ⌘K
              </kbd>
            </button>
            <Link
              href="/university-partners"
              className="btn btn-text mx-1 whitespace-nowrap text-[13.5px] !text-navy hover:!text-emerald-deep xl:mx-2 xl:text-[14.5px]"
            >
              Partner With Us
            </Link>
            <button type="button" onClick={() => open()} className="btn btn-primary whitespace-nowrap lg:px-3.5 lg:text-[14px] xl:px-5 xl:text-[15px]">
              Talk to a Counsellor
            </button>
          </div>

          <div className="flex items-center gap-1 lg:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="flex h-11 w-11 items-center justify-center rounded-lg text-navy"
            >
              <Search size={20} aria-hidden="true" />
            </button>
            <button
              ref={menuBtnRef}
              type="button"
              className="-mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-navy"
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              aria-controls="mobile-menu"
              onClick={() => setMenu((m) => !m)}
            >
              {menu ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {menu && (
          <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[68px] z-40 overflow-y-auto bg-white lg:hidden">
            <nav className="wrap py-4" aria-label="Mobile">
              <ul className="divide-y divide-line">
                {MOBILE_LINKS.map(([l, h]) => (
                  <li key={h}>
                    <Link href={h} className="flex min-h-14 items-center justify-between text-[17px] font-medium text-navy">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => {
                  setMenu(false);
                  open();
                }}
                className="btn btn-primary mt-6 w-full"
              >
                Talk to a Counsellor
              </button>
            </nav>
          </div>
        )}
      </header>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
