import { SiteChrome } from "@/components/chrome/SiteChrome";
import { SiteFooter } from "@/components/chrome/SiteFooter";
// Aboard section: expanding cards. To go back to the drag carousel, render <Aboard /> instead.
import { AboardCards as Aboard } from "@/components/sections/AboardCards";
import { Close } from "@/components/sections/Close";
import { Hero } from "@/components/sections/Hero";
import { Lantern } from "@/components/sections/Lantern";
import { WaysToUse } from "@/components/sections/WaysToUse";

export default function Home() {
  return (
    <>
      <SiteChrome mode="home" />
      <main className="landing">
        <Hero />
        <WaysToUse />
        <Aboard />
        <Lantern />
        <Close />
      </main>
      <SiteFooter />
    </>
  );
}
