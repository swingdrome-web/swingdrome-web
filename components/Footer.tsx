import Image from "next/image";
import InstagramIcon from "@/components/InstagramIcon";
import choirs from "@/content/choirs.json";
import texts from "@/content/layout.json";
import { whatsappDisplay, whatsappUrl } from "@/lib/contact";

const heading = "text-2xl font-extrabold font-stretch-75% md:text-[1.625rem]";
const link =
  "inline-flex min-h-11 items-center gap-2.5 decoration-2 underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink";

export default function Footer() {
  return (
    <footer id="redes" className="border-t-3 border-ink bg-sand">
      <div className="mx-auto grid max-w-330 gap-9 px-4 pt-12 pb-10 md:grid-cols-3 md:gap-8 md:px-8 md:pt-16 md:pb-12">
        <div>
          <Image
            className="h-18 w-auto md:h-22"
            src="/logo-positive.png"
            alt="Swingdrome"
            width={86}
            height={88}
          />
          <p className="mt-3.5 text-ash">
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
                  <InstagramIcon />@{choir.instagram}
                  <span className="sr-only">{texts.newTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={heading}>{texts.footer.contactHeading}</h2>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${link} mt-2 text-lg font-extrabold`}
          >
            WhatsApp {whatsappDisplay}
            <span className="sr-only">{texts.newTab}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
