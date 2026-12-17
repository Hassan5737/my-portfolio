import { Hero } from "@/components/home/Hero";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Security } from "@/components/home/Security";
import { About } from "@/components/home/About";
import { MoreWork } from "@/components/home/MoreWork";
import { Experience } from "@/components/home/Experience";
import { Writing } from "@/components/home/Writing";
import { Contact } from "@/components/home/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <Security />
      <About />
      <MoreWork />
      <Experience />
      <Writing />
      <Contact />
    </>
  );
}
