import Image from "next/image";
import FacebookIcon from "@/components/FacebookIcon";
import InstagramIcon from "@/components/InstagramIcon";
import PillLink from "@/components/PillLink";
import WhatsappIcon from "@/components/WhatsappIcon";
import YoutubeIcon from "@/components/YoutubeIcon";
import choirs from "@/content/choirs.json";
import texts from "@/content/layout.json";
import site from "@/content/site.json";
import { whatsappDisplay, whatsappUrl } from "@/lib/contact";

const heading = "text-2xl font-extrabold font-stretch-75% md:text-[1.625rem]";
const link =
  "inline-flex min-h-11 items-center gap-2.5 decoration-2 underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink";
const sticker =
  "flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-ink";

// Full class names so Tailwind finds them
const choirBg: Record<string, string> = {
  rock: "bg-rock",
  gospel: "bg-gospel",
  akelarre: "bg-akelarre",
};

// Networks shared by the three choirs
const sharedNetworks = [
  { name: "Facebook", href: site.social.facebook, Icon: FacebookIcon },
  { name: "YouTube", href: site.social.youtube, Icon: YoutubeIcon },
];

export default function Footer() {
  return (
    <footer id="redes" className="border-t-3 border-ink bg-sand">
      <div className="mx-auto grid max-w-330 gap-9 px-4 pt-12 pb-10 md:grid-cols-2 md:gap-8 md:px-8 md:pt-16 md:pb-12 lg:grid-cols-3">
        <div className="flex items-center gap-4 md:block">
          <Image
            className="h-18 w-auto shrink-0 md:h-22"
            src="/logo-positive.png"
            alt="Swingdrome"
            width={86}
            height={88}
          />
          <p className="text-ash md:mt-3.5">
            {texts.footer.tagline}
            <br />
            {texts.footer.locations}
          </p>
        </div>
        <div>
          <h2 className={heading}>{texts.footer.socialHeading}</h2>
          <ul className="mt-2" role="list">
            {choirs.map((choir) => (
              <li key={choir.id}>
                <a
                  href={`https://instagram.com/${choir.instagram}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  <span className={`${sticker} ${choirBg[choir.id]}`}>
                    <InstagramIcon />
                  </span>
                  <span>
                    <span className="sr-only"> Instagram: </span>@
                    {choir.instagram}
                    <span className="sr-only"> {texts.newTab}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex gap-8" role="list">
            {sharedNetworks.map(({ name, href, Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  <span className={`${sticker} bg-brand`}>
                    <Icon />
                  </span>
                  <span>
                    {name}
                    <span className="sr-only"> {texts.newTab}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={heading}>{texts.footer.contactHeading}</h2>
          <PillLink
            href={whatsappUrl}
            ariaLabel={`WhatsApp ${whatsappDisplay} ${texts.newTab}`}
            variant="compact"
            className="mt-4 w-full bg-brand md:w-auto"
          >
            <WhatsappIcon />
            WhatsApp {whatsappDisplay}
          </PillLink>
        </div>
      </div>
    </footer>
  );
}
