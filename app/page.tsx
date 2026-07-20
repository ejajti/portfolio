import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import ServicesOverview from "@/components/home/ServicesOverview";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import CtaSection from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Freelance razvoj web aplikacija",
  description:
    "Freelance razvoj web aplikacija: brze, pristupačne i bezbedne sajtove i sisteme za klijente i poslodavce.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <FeaturedProjects />
      <CtaSection />
    </>
  );
}
