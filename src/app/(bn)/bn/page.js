import SitePage from "@/components/SitePage";
import { buildPageMetadata } from "@/content/metadata";

export const metadata = buildPageMetadata("bn", "/bn/");

export default function BanglaPage() {
  return <SitePage locale="bn" />;
}
