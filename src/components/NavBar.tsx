"use client";

import { useEffect, useState } from "react";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

type LinkId = (typeof links)[number]["id"];

export function NavBar() {
  const [active, setActive] = useState<LinkId>("home");

  useEffect(() => {
    const getActiveFromScroll = () => {
      const probeY = Math.min(Math.round(window.innerHeight * 0.55), 420);

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      ) {
        setActive("contact");
        return;
      }

      const match = links.findLast((l) => {
        const el = document.getElementById(l.id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= probeY;
      });

      if (match) setActive(match.id);
    };

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(getActiveFromScroll);
    };

    getActiveFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-300 bg-[#f1f3f9]/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <nav className="hidden items-center gap-6 text-sm text-zinc-600 sm:flex">
          {links.map((l) => {
            const isActive = active === l.id;
            return (
              <a
                key={l.id}
                href={`#${l.id}`}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setActive(l.id)}
                className={[
                  "pb-1 transition-colors",
                  isActive
                    ? "border-b-2 border-zinc-500 text-zinc-900"
                    : "text-zinc-600 hover:text-zinc-900",
                ].join(" ")}
              >
                {l.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
