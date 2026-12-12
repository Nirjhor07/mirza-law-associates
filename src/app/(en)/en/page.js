import SitePage from "@/components/SitePage";
import { buildPageMetadata } from "@/content/metadata";

export const metadata = buildPageMetadata("en", "/en/");

export default function EnglishPage() {
  return <SitePage locale="en" />;
}
