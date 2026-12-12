import { SITE_CONFIG } from "@/content/site";

export default function About({ t }) {
  return (
    <section
      id={SITE_CONFIG.sectionIds.about}
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-b border-[#E2E6ED] bg-[#F5F6F8]"
    >
      <div className="mx-auto grid max-w-6xl items-stretch gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="motion-rise order-2 lg:order-1 lg:col-span-5">
          <div className="h-full overflow-hidden rounded-lg border border-[#E2E6ED] bg-white shadow-xs">
            <img
              src={SITE_CONFIG.images.about.src}
              alt={t.about.imageAlt}
              width={SITE_CONFIG.images.about.width}
              height={SITE_CONFIG.images.about.height}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
            />
          </div>
        </div>

        <div className="motion-rise motion-delay-1 order-1 lg:order-2 lg:col-span-7">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5D22]">
            <span
              aria-hidden="true"
              className="inline-block h-0.5 w-6 bg-[#B8964F]"
            />
            {t.about.eyebrow}
          </p>

          <h2
            id="about-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-[#112442] sm:text-3xl"
          >
            {t.about.heading}
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#2C3748] sm:text-lg">
            {t.about.intro}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#2C3748]">
            {t.about.leadership}
          </p>

          <h3 className="mt-6 text-lg font-bold text-[#112442]">
            {t.about.approachHeading}
          </h3>
          <ul className="mt-3 space-y-3">
            {t.about.approachPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-base leading-relaxed text-[#2C3748]"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-[#B8964F]"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#2C3748]">
            {t.about.closing}
          </p>
          <p className="mt-3 font-semibold text-[#112442]">{t.about.tagline}</p>
          <a
            href={`#${SITE_CONFIG.sectionIds.contact}`}
            className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#112442] bg-white px-5 py-2.5 text-sm font-semibold text-[#112442] transition-colors hover:bg-[#112442] hover:text-white"
          >
            {t.about.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
