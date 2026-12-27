"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV, SITE_NAME } from "@/lib/site";

export function Header({ phone }: { phone: string | null }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy text-stone">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="font-serif text-lg tracking-tight text-white">
          {SITE_NAME}
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-stone/90 hover:text-white">
              {item.label}
            </Link>
          ))}
          {phone ? (
            <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="text-sm font-semibold text-amber">
              {phone}
            </a>
          ) : null}
          <Link
            href="/get-a-quote"
            className="rounded-md bg-copper px-3 py-2 text-sm font-semibold text-white hover:bg-copper-dark"
          >
            Free assessment
          </Link>
        </nav>
        <button
          type="button"
          className="rounded-md border border-white/20 px-3 py-2 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" className="border-t border-white/10 px-4 py-3 md:hidden" aria-label="Mobile">
          <ul className="flex flex-col gap-3">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-1" onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
            {phone ? (
              <li>
                <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="font-semibold text-amber">
                  Call {phone}
                </a>
              </li>
            ) : null}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
