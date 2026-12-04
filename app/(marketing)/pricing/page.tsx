import type { Metadata } from "next";
import { CTA, FAQ, Pricing } from "@/components/edutrone/marketing";

export const metadata: Metadata = { title: "Pricing", description: "EduTrone plans for tutoring centers, schools and institutions." };

export default function PricingPage() {
  return (
    <>
      <Pricing />
      <FAQ />
      <CTA />
    </>
  );
}
