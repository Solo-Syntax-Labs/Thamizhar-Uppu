"use client";

import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const PHONE_LINK = "tel:+919946589434";

const NAV_LINKS = [
  { href: "#home", label: "முகப்பு" },
  { href: "#about", label: "எங்களைப் பற்றி" },
  { href: "#features", label: "சிறப்பம்சங்கள்" },
  { href: "#products", label: "தயாரிப்புகள்" },
  { href: "#contact", label: "தொடர்பு" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-teal-light/30 bg-sand-light/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#home" className="flex items-center gap-2">
          <span className="text-2xl">🧂</span>
          <span className="text-lg font-black text-teal-deep">
            தமிழர் உப்பு
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-semibold text-ink transition hover:text-teal"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href={PHONE_LINK}
            className="inline-flex items-center gap-2 rounded-full bg-teal-deep px-4 py-2 text-sm font-bold text-white transition hover:bg-teal"
          >
            <Phone className="h-4 w-4" />
            99465 89434
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          className="text-teal-deep md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-teal-light/30 bg-sand-light md:hidden">
          <ul className="flex flex-col gap-1 px-4 py-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-ink transition hover:bg-teal-light/20"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <a
                href={PHONE_LINK}
                className="flex items-center justify-center gap-2 rounded-full bg-teal-deep px-4 py-2 text-sm font-bold text-white"
              >
                <Phone className="h-4 w-4" />
                99465 89434
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
