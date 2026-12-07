import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGastecCountryBySlug } from "@/lib/data/gastec-countries";
import { GastecCountryPage } from "@/components/gastec/GastecCountryPage";

const country = getGastecCountryBySlug("gastec-kuwait")!;

export const metadata: Metadata = {
  title: country.metaTitle,
  description: country.metaDescription,
};

export default function GastecKuwaitPage() {
  if (!country) notFound();
  return <GastecCountryPage country={country} />;
}
