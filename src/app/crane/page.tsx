import type { Metadata } from "next";
import { craneMeta } from "@/content/crane";
import { absoluteTitle } from "@/content/seo";
import { ContactFooter } from "@/components/chrome/ContactFooter";
import { MobileNav } from "@/components/chrome/MobileNav";
import { CraneClose } from "@/components/crane/CraneClose";
import { CraneFit } from "@/components/crane/CraneFit";
import { CraneHero } from "@/components/crane/CraneHero";
import { CraneJobs } from "@/components/crane/CraneJobs";
import { CranePayload } from "@/components/crane/CranePayload";
import { CraneSites } from "@/components/crane/CraneSites";
import { CraneSpecs } from "@/components/crane/CraneSpecs";

export const metadata: Metadata = {
  title: absoluteTitle(craneMeta.title),
  description: craneMeta.description,
  robots: { index: false, follow: false },
};

export default function CranePage() {
  return (
    <main id="main">
      <CraneHero />
      <CraneJobs />
      <CraneFit />
      <CraneSites />
      <CranePayload />
      <CraneSpecs />
      <CraneClose />
      <ContactFooter />
      <MobileNav tone="light" />
    </main>
  );
}
