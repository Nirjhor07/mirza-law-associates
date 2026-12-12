import { SITE_CONFIG } from "@/content/site";

export default function Chairman({ t }) {
  const portraitSrc = SITE_CONFIG.images.chairmanPortrait;

  return (
    <section
      id={SITE_CONFIG.sectionIds.chairman}
      aria-labelledby="chairman-heading"
      className="scroll-mt-20 border-b border-[#E2E6ED] bg-[#F5F6F8]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="motion-rise grid items-center gap-10 rounded-xl border border-[#E2E6ED] bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            {portraitSrc ? (
              <div className="overflow-hidden rounded-lg border border-[#E2E6ED] bg-[#F5F6F8]">
                <img
                  src={portraitSrc}
                  alt={t.chairman.portraitAlt}
                  width={600}
                  height={750}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            ) : (
              <div
                aria-label={t.chairman.placeholderBadge}
                className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-lg border border-dashed border-[#B8964F] bg-[#F5F6F8] p-6 text-center"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#E2E6ED] bg-white p-3 shadow-xs">
                  <img
                    src={SITE_CONFIG.logo.src}
                    alt=""
                    width={56}
                    height={56}
                    className="h-14 w-14 object-contain opacity-85"
                  />
                </div>
                <span className="mt-5 inline-flex items-center rounded-full border border-[#B8964F]/50 bg-white px-3 py-1 text-xs font-semibold text-[#112442]">
                  {t.chairman.placeholderBadge}
                </span>
                <p className="mt-3 max-w-[22ch] text-xs leading-relaxed text-[#526075]">
                  {t.chairman.placeholderNote}
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-8">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5D22]">
              <span
                aria-hidden="true"
                className="inline-block h-0.5 w-6 bg-[#B8964F]"
              />
              {t.chairman.eyebrow}
            </p>

            <h2
              id="chairman-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-[#112442] sm:text-3xl"
            >
              {t.chairman.heading}
            </h2>

            <div className="mt-6 border-l-2 border-[#B8964F] pl-4">
              <p className="font-heading text-xl font-bold text-[#112442] sm:text-2xl">
                {t.chairman.name}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#526075]">
                {t.chairman.role}
              </p>
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#2C3748] sm:text-lg">
              {t.chairman.bio}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
