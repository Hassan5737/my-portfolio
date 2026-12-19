import { Hero } from "@/components/home/Hero";
import { Activity } from "@/components/home/Activity";
import { Experience } from "@/components/home/Experience";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Security } from "@/components/home/Security";
import { MoreWork } from "@/components/home/MoreWork";
import { Writing } from "@/components/home/Writing";
import { Contact } from "@/components/home/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Activity />
      <Experience />
      <FeaturedWork />
      <Security />
      <MoreWork />
      <Writing />
      <Contact />
    </>
  );
}
