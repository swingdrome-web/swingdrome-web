import Image from "next/image";
import texts from "@/content/under-construction.json";
import contact from "@/content/contact.json";
import choirs from "@/content/choirs.json";

const whatsappUrl = `https://wa.me/${contact.whatsapp}`;

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
      <Image
        className="h-30 w-auto md:h-50"
        src="/logo-negative.png"
        alt="Swingdrome"
        width={196}
        height={200}
        preload
      />
      <h1>{texts.title}</h1>
      <p>{texts.paragraph}</p>
      <p>{texts.locations}</p>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${texts.whatsappCta} ${texts.newTab}`}
      >
        {texts.whatsappCta}
      </a>
      <nav aria-labelledby="instagram-heading">
        <h2 id="instagram-heading">{texts.instagramHeading}</h2>
        <ul>
          {choirs.map((choir) => (
            <li key={choir.id}>
              <a
                href={`https://instagram.com/${choir.instagram}/`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${choir.instagram} ${texts.newTab}`}
              >
                @{choir.instagram}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
