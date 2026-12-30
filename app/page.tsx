import PillLink from "@/components/PillLink";
import layout from "@/content/layout.json";
import texts from "@/content/home.json";
import { whatsappUrl } from "@/lib/contact";

const section = "mx-auto min-h-96 max-w-330 px-4 py-12 md:px-8 md:py-14";

// Skeleton: the real sections come in feat/home
export default function Home() {
  return (
    <>
      <section className={section}>
        <h1 className="max-w-3xl text-display uppercase font-stretch-[62%]">
          {texts.title}
        </h1>
        <p className="mt-5 max-w-xl text-lead">{texts.intro}</p>
        <PillLink
          href={whatsappUrl}
          ariaLabel={`${texts.cta} ${layout.newTab}`}
          variant="primary"
          className="mt-6 w-full bg-brand md:w-auto"
        >
          {texts.cta}
        </PillLink>
      </section>
      <section id="que-es" className={section}>
        <h2 className="text-lead">{texts.aboutHeading}</h2>
      </section>
      <section id="coros" className={section}>
        <h2 className="text-display uppercase font-stretch-[62%]">
          {texts.choirsHeading}
        </h2>
      </section>
    </>
  );
}
