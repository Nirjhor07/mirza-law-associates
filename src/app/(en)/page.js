import SitePage from "@/components/SitePage";
import { buildPageMetadata } from "@/content/metadata";

export const metadata = buildPageMetadata("en", "/");

export default function RootEntryPage() {
  return <SitePage locale="en" />;
}
