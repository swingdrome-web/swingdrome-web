import Image from "next/image";
import texts from "@/content/under-construction.json";
import contact from "@/content/contact.json";
import choirs from "@/content/choirs.json";
import PillLink from "@/components/PillLink";
import InstagramIcon from "@/components/InstagramIcon";

const whatsappUrl = `https://wa.me/${contact.whatsapp}`;
const choirBg: Record<string, string> = {
  rock: "bg-rock",
  gospel: "bg-gospel",
  akelarre: "bg-akelarre",
};

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center-safe gap-4 px-6 py-10 text-center md:gap-5">
      <Image
        className="h-35 w-auto md:h-50"
        src="/logo-negative.png"
        alt="Swingdrome"
        width={196}
        height={200}
        preload
      />
      <h1 className="text-display uppercase font-stretch-[62%]">
        {texts.title}
      </h1>
      <p className="text-lead md:text-[1.3125rem]">{texts.paragraph}</p>
      <p className="text-lead">{texts.locations}</p>
      <PillLink
        href={whatsappUrl}
        ariaLabel={`${texts.whatsappCta} ${texts.newTab}`}
        variant="primary"
        className="w-full bg-brand md:w-auto"
      >
        {texts.whatsappCta}
      </PillLink>
      <nav
        aria-labelledby="instagram-heading"
        className="flex w-full flex-col gap-4"
      >
        <h2 id="instagram-heading" className="text-label">
          {texts.instagramHeading}
        </h2>
        <ul
          className="flex w-full max-w-70 flex-col gap-3 self-center md:max-w-none md:flex-row md:flex-wrap md:justify-center md:gap-3.5"
          role="list"
        >
          {choirs.map((choir) => (
            <li key={choir.id}>
              <PillLink
                href={`https://instagram.com/${choir.instagram}/`}
                ariaLabel={`@${choir.instagram} ${texts.newTab}`}
                variant="instagram"
                className={`${choirBg[choir.id]} w-full md:w-auto`}
              >
                <InstagramIcon />@{choir.instagram}
              </PillLink>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
