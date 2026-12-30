"use client";

import Link from "next/link";
import { useRef } from "react";

type MobileMenuProps = {
  label: string;
  navLabel: string;
  links: { href: string; label: string }[];
};

// Native popover: the browser opens it, closes it with Escape or a tap outside,
// and tells screen readers whether it is expanded (ADR-020)
export default function MobileMenu({
  label,
  navLabel,
  links,
}: MobileMenuProps) {
  const menuRef = useRef<HTMLElement>(null);

  return (
    <div className="md:hidden">
      <button
        type="button"
        popoverTarget="mobile-menu"
        aria-label={label}
        className="flex size-11 cursor-pointer items-center justify-center rounded-full border-3 border-ink focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
      >
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
      {/* No display class here: it would override the closed popover's display: none */}
      <nav
        id="mobile-menu"
        ref={menuRef}
        popover="auto"
        aria-label={navLabel}
        className="inset-x-0 top-16.25 bottom-auto w-full border-b-3 border-ink bg-paper px-4 py-2 text-ink"
      >
        <ul role="list">
          {links.map((link) => (
            <li key={link.href}>
              {/* A tap inside the popover does not close it, so the link does */}
              <Link
                href={link.href}
                onClick={() => menuRef.current?.hidePopover()}
                className="flex min-h-12 items-center text-lg font-bold focus-visible:outline-3 focus-visible:outline-ink"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
