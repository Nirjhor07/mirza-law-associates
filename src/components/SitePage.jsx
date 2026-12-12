import { TRANSLATIONS } from "@/content/translations";
import Header from "./Header";
import Hero from "./Hero";
import About from "./About";
import PracticeAreas from "./PracticeAreas";
import Chairman from "./Chairman";
import Contact from "./Contact";
import Footer from "./Footer";

export default function SitePage({ locale }) {
  const t = TRANSLATIONS[locale];

  return (
    <>
      <Header locale={locale} t={t} />
      <main id="main-content" className="flex-1">
        <Hero t={t} />
        <About t={t} />
        <PracticeAreas t={t} />
        <Chairman t={t} />
        <Contact t={t} />
      </main>
      <Footer locale={locale} t={t} />
    </>
  );
}
