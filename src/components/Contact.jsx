import { SITE_CONFIG } from "@/content/site";
import { EmailIcon, WhatsAppIcon } from "./ContactIcons";

export default function Contact({ t }) {
  const c = t.contact;
  const methods = [
    {
      id: "phone",
      label: c.items.phoneLabel,
      details: SITE_CONFIG.contact.phoneDisplay,
      href: SITE_CONFIG.contact.phoneHref,
      action: c.items.phoneAction,
    },
    {
      id: "whatsapp",
      label: c.items.whatsappLabel,
      details: c.items.whatsappDetails,
      href: SITE_CONFIG.contact.whatsappHref,
      action: c.items.whatsappAction,
      external: true,
    },
    {
      id: "email",
      label: c.items.emailLabel,
      details: SITE_CONFIG.contact.email,
      href: SITE_CONFIG.contact.emailHref,
      action: c.items.emailAction,
    },
    {
      id: "facebook",
      label: c.items.facebookLabel,
      details: c.items.facebookDetails,
      href: SITE_CONFIG.contact.facebookHref,
      action: c.items.facebookAction,
      external: true,
    },
  ];

  return (
    <section
      id={SITE_CONFIG.sectionIds.contact}
      aria-labelledby="contact-heading"
      className="scroll-mt-20 bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5D22]">
            <span
              aria-hidden="true"
              className="inline-block h-0.5 w-6 bg-[#B8964F]"
            />
            {c.eyebrow}
          </p>
          <h2
            id="contact-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-[#112442] sm:text-3xl"
          >
            {c.heading}
          </h2>
          <p className="mt-3 text-base text-[#2C3748]">{c.intro}</p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {methods.map((method) => (
              <article
                key={method.id}
                className="contact-card motion-rise flex min-h-[180px] flex-col rounded-lg border border-[#E2E6ED] bg-white p-5 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#B8964F] hover:shadow-md"
              >
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#526075]">
                  {method.label}
                </h3>
                <p
                  dir={
                    method.id === "phone" || method.id === "email"
                      ? "ltr"
                      : undefined
                  }
                  className={`mt-3 text-sm leading-relaxed text-[#526075] ${
                    method.id === "phone"
                      ? "text-base font-bold text-[#112442] sm:text-lg"
                      : method.id === "email"
                        ? "break-all font-semibold text-[#112442]"
                        : ""
                  }`}
                >
                  {method.details}
                </p>
                <a
                  href={method.href}
                  target={method.external ? "_blank" : undefined}
                  rel={method.external ? "noopener noreferrer" : undefined}
                  className="group mt-auto inline-flex min-h-[42px] w-fit items-center justify-center gap-2 rounded-md bg-[#112442] px-4 py-2 text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#1A3560] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8964F]"
                >
                  {method.id === "whatsapp" && (
                    <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  )}
                  {method.id === "email" && (
                    <EmailIcon className="h-5 w-5 shrink-0" />
                  )}
                  <span>{method.action}</span>
                  {method.external && (
                    <>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      >
                        ↗
                      </span>
                      <span className="sr-only">({c.opensInNewTab})</span>
                    </>
                  )}
                </a>
              </article>
            ))}
          </div>

          <div className="flex flex-col justify-between overflow-hidden rounded-lg border border-[#E2E6ED] bg-[#F5F6F8] lg:col-span-5">
            <img
              src={SITE_CONFIG.images.chambers.src}
              alt={c.imageAlt}
              width={SITE_CONFIG.images.chambers.width}
              height={SITE_CONFIG.images.chambers.height}
              loading="lazy"
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#526075]">
                  {c.items.addressLabel}
                </p>
                <address className="mt-2 not-italic text-base font-medium leading-relaxed text-[#112442]">
                  {c.items.addressValue}
                </address>
              </div>
              <div className="mt-5">
                <a
                  href={SITE_CONFIG.contact.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#112442] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1A3560]"
                >
                  <span>{c.items.directionsAction}</span>
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only">({c.opensInNewTab})</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
