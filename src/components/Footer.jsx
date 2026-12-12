import { SITE_CONFIG } from "@/content/site";
import { EmailIcon, WhatsAppIcon } from "./ContactIcons";

export default function Footer({ locale, t }) {
  const homeHref = locale === "bn" ? SITE_CONFIG.routes.bn : SITE_CONFIG.routes.en;

  return (
    <footer className="mt-auto border-t-4 border-[#B8964F] bg-[#112442] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href={homeHref}
              className="inline-flex items-center gap-3 rounded-md text-white no-underline"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-white p-1">
                <img
                  src={SITE_CONFIG.logo.src}
                  alt={t.logoAlt}
                  width={44}
                  height={44}
                  className="h-10 w-10 object-contain"
                />
              </span>
              <span className="font-heading text-lg font-bold text-white">
                {t.firmName}
              </span>
            </a>

            <p className="mt-4 text-sm leading-relaxed text-[#E2E6ED]">
              {t.contact.items.addressValue}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B8964F]">
              {t.footer.navigationHeading}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {t.nav.items.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex min-h-[36px] items-center text-[#E2E6ED] transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B8964F]">
              {t.footer.contactHeading}
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#E2E6ED]">
              <li>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  dir="ltr"
                  className="inline-flex min-h-[36px] items-center hover:text-white"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="inline-flex min-h-[36px] items-center gap-2 break-all hover:text-white"
                >
                  <EmailIcon className="h-4 w-4 shrink-0" />
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-2 hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>{t.contact.items.whatsappAction}</span>
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only">({t.contact.opensInNewTab})</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B8964F]">
            {t.footer.disclaimerHeading}
          </p>
          <p className="mt-2 max-w-4xl text-xs leading-relaxed text-[#E2E6ED] sm:text-sm">
            {t.footer.disclaimer}
          </p>
          <p className="mt-4 text-xs text-[#C7D0DE]">
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
