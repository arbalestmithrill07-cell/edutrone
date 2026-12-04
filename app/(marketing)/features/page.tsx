import type { Metadata } from "next";
import { AIShowcase, CTA, Features, HowItWorks } from "@/components/edutrone/marketing";

export const metadata: Metadata = { title: "Features", description: "Enrollment, attendance, gradebook, communication and AI automation for schools." };

export default function FeaturesPage() {
  return (
    <>
      <Features />
      <HowItWorks />
      <AIShowcase />
      <CTA />
    </>
  );
}
