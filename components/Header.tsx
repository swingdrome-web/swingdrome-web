import Image from "next/image";
import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";
import PillLink from "@/components/PillLink";
import texts from "@/content/layout.json";
import { whatsappUrl } from "@/lib/contact";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b-3 border-ink bg-paper md:static">
      <div className="mx-auto flex max-w-330 items-center gap-2.5 px-4 py-2 md:gap-9 md:px-8 md:py-3">
        <Link
          href="/"
          className="mr-auto focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink md:mr-0"
        >
          <Image
            className="h-11.5 w-auto md:h-15"
            src="/logo-positive.png"
            alt={texts.homeLink}
            width={59}
            height={60}
            preload
          />
        </Link>
        <nav aria-label={texts.navLabel} className="hidden flex-1 md:block">
          <ul className="flex gap-7" role="list">
            {texts.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center font-semibold decoration-2 underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <PillLink
          href={whatsappUrl}
          ariaLabel={`${texts.cta} ${texts.newTab}`}
          variant="compact"
          className="bg-brand"
        >
          {texts.cta}
        </PillLink>
        <MobileMenu
          label={texts.menu}
          navLabel={texts.navLabel}
          links={texts.links}
        />
      </div>
    </header>
  );
}
