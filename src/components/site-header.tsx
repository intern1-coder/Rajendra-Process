"use client";

import Link from "next/link";
import { useState } from "react";
import { categories } from "@/data/catalogue";
import { siteConfig } from "@/lib/site-config";

const links = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About us" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-3" aria-label={`${siteConfig.name} home`}>
          <span
            aria-hidden="true"
            className="grid h-9 w-9 place-items-center rounded-md bg-accent font-display text-lg font-bold text-accent-ink"
          >
            R
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">rajendra process</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-semibold text-paper/90 hover:text-accent">
            Home
          </Link>
          <div className="group relative">
            <Link
              href="/products"
              className="flex items-center gap-1 text-sm font-semibold text-paper/90 hover:text-accent"
            >
              Our products
              <span aria-hidden="true" className="text-xs">▾</span>
            </Link>
            <div className="invisible absolute right-0 top-full w-72 translate-y-2 rounded-xl border border-line bg-panel p-2 opacity-0 shadow-2xl transition group-focus-within:visible group-focus-within:translate-y-3 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-3 group-hover:opacity-100">
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/products/${c.slug}`}
                  className="block rounded-lg px-3 py-2 text-sm text-paper/90 hover:bg-raised hover:text-accent"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/about-us" className="text-sm font-semibold text-paper/90 hover:text-accent">
            About us
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink hover:brightness-110"
          >
            Get a quote
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="rounded-full border border-line px-4 py-2 text-sm font-semibold md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-panel md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-4">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-semibold text-paper"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 text-xs uppercase tracking-widest text-muted">Products</li>
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/products/${c.slug}`}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-paper/90"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
