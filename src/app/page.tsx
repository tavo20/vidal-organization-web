import { Hero } from "@/components/Hero";
import { Benefits } from "@/components/Benefits";
import { Steps } from "@/components/Steps";
import { ServicesPreview } from "@/components/ServicesPreview";
import { University } from "@/components/University";
import { Team } from "@/components/Team";
import { CTA } from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Benefits />
      <Steps />
      <ServicesPreview />
      <University />
      <Team />
      <CTA />
    </>
  );
}
