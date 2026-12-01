"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Container } from "@/components/Container";
import { ContactModal } from "@/components/ContactModal";
import { IconClose, IconMenu } from "@/components/icons";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, closeMenu]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-md">
        <Container className="flex h-14 items-center justify-between">
          <Link href="/" className="text-base font-medium text-fg transition-colors hover:text-accent-1">
            <span className="text-accent-1">.</span>nigelsmith
          </Link>

          <nav className="hidden items-center gap-6 sm:flex" aria-label="Main">
            {links.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`text-sm transition-colors ${active ? "text-fg" : "text-muted hover:text-fg"}`}
                >
                  {label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="h-8 rounded-lg border border-border bg-surface px-3 text-sm text-fg transition-colors hover:bg-raised"
            >
              Contact
            </button>
          </nav>

          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-lg border border-border text-fg transition-colors hover:bg-raised sm:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <IconClose className="size-5" /> : <IconMenu className="size-5" />}
          </button>
        </Container>
      </header>

      <div
        id="mobile-nav"
        className={`fixed inset-0 z-[60] bg-bg/95 backdrop-blur-md transition-opacity duration-200 sm:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <div
          className={`flex min-h-full flex-col items-center justify-center gap-8 px-6 transition-transform duration-200 ${
            menuOpen ? "translate-y-0" : "-translate-y-2"
          }`}
        >
          <button
            type="button"
            className="absolute right-6 top-6 h-10 rounded-lg border border-border px-3 text-sm text-secondary transition-colors hover:text-fg"
            onClick={closeMenu}
          >
            Close
          </button>
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`text-2xl font-medium transition-colors ${active ? "text-fg" : "text-secondary hover:text-fg"}`}
                onClick={closeMenu}
              >
                {label}
              </Link>
            );
          })}
          <button
            type="button"
            className="text-2xl font-medium text-secondary transition-colors hover:text-fg"
            onClick={() => {
              closeMenu();
              setContactOpen(true);
            }}
          >
            Contact
          </button>
        </div>
      </div>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
