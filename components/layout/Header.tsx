"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { useEnquiry } from "@/components/forms/EnquiryProvider";
import SearchDialog from "@/components/directory/SearchDialog";

const COURSE_MENU_LINKS: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "All Programmes", href: "/courses", note: "Search & filter all degrees" },
  { label: "MBA Programmes", href: "/courses?q=MBA", note: "Full-time, Online & Executive MBA" },
  { label: "BBA & Management", href: "/courses?q=BBA", note: "Undergraduate business degrees" },
  { label: "BCA & MCA", href: "/courses?discipline=it-computer-applications", note: "Computing & software tracks" },
  { label: "B.Tech & M.Tech", href: "/courses?discipline=engineering-technology", note: "Engineering & technical degrees" },
  { label: "Online & Distance Degrees", href: "/online-degrees", note: "UGC-DEB checks, Online MBA & MCA" },
  { label: "Compare Options", href: "/compare", note: "Side-by-side course & university comparison" },
];

const MOBILE_LINKS: ReadonlyArray<[string, string]> = [
  ["Home", "/"],
  ["Explore Courses", "/courses"],
  ["Universities", "/universities"],
  ["Colleges", "/colleges"],
  ["Universities in India", "/universities-in-india"],
  ["For Professionals", "/working-professionals"],
  ["Resources", "/resources"],
  ["About Us", "/about"],
  ["Compare Side by Side", "/compare"],
  ["Partner With Us", "/partner-with-us"],
  ["Contact", "/contact"],
];

export default function Header() {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const coursesRef = useRef<HTMLDivElement>(null);
  const coursesTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const { open } = useEnquiry();

  const isActive = (p: string) => (p === "/" ? pathname === "/" : pathname === p || pathname.startsWith(`${p}/`));

  useEffect(() => {
    setMenu(false);
    setCoursesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!coursesRef.current?.contains(e.target as Node)) setCoursesOpen(false);
    };
    const onShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setCoursesOpen(false);
      }
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onShortcut);
    return () => {
      clearTimeout(coursesTimer.current);
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onShortcut);
    };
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

  const navLinkCls = (href: string) =>
    `inline-flex min-h-10 items-center whitespace-nowrap rounded-lg px-1.5 text-[12.5px] font-medium transition-colors hover:text-emerald 2xl:px-2.5 2xl:text-[13.5px] ${
      isActive(href) ? "bg-mist font-semibold text-navy" : "text-ink/80"
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="wrap flex h-[72px] items-center justify-between gap-3">
          <Link href="/" aria-label="Yuktaro Home" className="shrink-0">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main">
            <Link href="/" className={navLinkCls("/")}>
              Home
            </Link>

            <div
              ref={coursesRef}
              className="relative"
              onMouseEnter={() => {
                clearTimeout(coursesTimer.current);
                setCoursesOpen(true);
              }}
              onMouseLeave={() => {
                coursesTimer.current = setTimeout(() => setCoursesOpen(false), 120);
              }}
            >
              <button
                type="button"
                aria-expanded={coursesOpen}
                aria-haspopup="true"
                onClick={() => setCoursesOpen((o) => !o)}
                className={`${navLinkCls("/courses")} gap-1`}
              >
                Explore Courses
                <ChevronDown size={13} className={`transition-transform ${coursesOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {coursesOpen && (
                <div className="absolute left-0 top-full z-50 pt-2">
                  <div className="w-72 rounded-2xl border border-line bg-white p-2 shadow-[0_18px_40px_-14px_rgba(16,28,53,0.22)]">
                    <ul>
                      {COURSE_MENU_LINKS.map((item) => (
                        <li key={item.href}>
                          <Link href={item.href} className="block rounded-xl px-3 py-2.5 hover:bg-mist">
                            <span className="block text-[13.5px] font-semibold text-navy">{item.label}</span>
                            <span className="block text-xs text-slate">{item.note}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            <Link href="/universities" className={navLinkCls("/universities")}>
              Universities
            </Link>
            <Link href="/colleges" className={navLinkCls("/colleges")}>
              Colleges
            </Link>
            <Link href="/universities-in-india" className={navLinkCls("/universities-in-india")}>
              States
            </Link>
            <Link href="/working-professionals" className={navLinkCls("/working-professionals")}>
              For Professionals
            </Link>
            <Link href="/resources" className={navLinkCls("/resources")}>
              Resources
            </Link>
            <Link href="/about" className={navLinkCls("/about")}>
              About Us
            </Link>
          </nav>

          <div className="hidden items-center gap-1.5 xl:flex 2xl:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search courses, universities and guides (Cmd+K)"
              title="Search (⌘K)"
              className="inline-flex h-10 w-10 items-center justify-center gap-1.5 rounded-xl border border-line bg-mist/70 text-xs font-medium text-slate transition-colors hover:border-navy/40 hover:text-navy 2xl:w-auto 2xl:px-2.5"
            >
              <Search size={15} aria-hidden="true" />
              <kbd className="hidden rounded border border-line bg-white px-1 py-0.5 text-[10px] font-semibold text-slate 2xl:inline">
                ⌘K
              </kbd>
            </button>
            <Link
              href="/partner-with-us"
              className="btn btn-secondary !min-h-10 !px-3 whitespace-nowrap !text-[12.5px] 2xl:!px-3.5 2xl:!text-[13px]"
            >
              Partner With Us
            </Link>
            <button
              type="button"
              onClick={() => open()}
              className="btn btn-primary !min-h-10 !px-3 whitespace-nowrap !text-[12.5px] 2xl:!px-4 2xl:!text-[13.5px]"
            >
              Get Free Guidance
            </button>
          </div>

          <div className="flex items-center gap-1.5 xl:hidden">
            <button
              type="button"
              onClick={() => open()}
              className="hidden btn btn-primary !min-h-9 !px-3.5 !text-xs sm:inline-flex"
            >
              Get Free Guidance
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-navy hover:bg-mist"
            >
              <Search size={20} aria-hidden="true" />
            </button>
            <button
              ref={menuBtnRef}
              type="button"
              className="-mr-1 flex h-10 w-10 items-center justify-center rounded-lg text-navy hover:bg-mist"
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
          <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-white xl:hidden">
            <nav className="wrap py-5" aria-label="Mobile">
              <ul className="divide-y divide-line">
                {MOBILE_LINKS.map(([l, h]) => (
                  <li key={h}>
                    <Link
                      href={h}
                      className={`flex min-h-12 items-center justify-between text-[16px] font-medium ${
                        isActive(h) ? "font-semibold text-emerald" : "text-navy"
                      }`}
                    >
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMenu(false);
                    open();
                  }}
                  className="btn btn-primary w-full"
                >
                  Get Free Guidance
                </button>
                <Link href="/partner-with-us" className="btn btn-secondary w-full">
                  Partner With Us
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
