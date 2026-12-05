import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { DetectionTableClient } from "@/components/detection/DetectionTableClient";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Find the Right Tube | GASTEC Detector Tube Search | Al Ghwasa",
  description:
    "Search GASTEC's full range of 880+ detector tubes by gas, product number, or application. Official GASTEC Japan distributor across UAE & GCC.",
};

export default function DetectionTablePage() {
  return (
    <div className="w-full min-h-screen bg-white text-[#0F2E53] flex flex-col">
      <SiteHeader />
      <main className="w-full flex-1">
        <DetectionTableClient />
        <ContactSection id="contact" />
      </main>
      <SiteFooter />
    </div>
  );
}
