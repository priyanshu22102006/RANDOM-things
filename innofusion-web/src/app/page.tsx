import Hero from "@/sections/Hero";
import { Navigation } from "@/components/Common";
import { Tracks } from "@/sections/Tracks";
import { Hall, Timeline, Rewards, Grounds } from "@/sections/Chapters";
import { FAQ, Archives } from "@/sections/Archives";
import Motion from "@/animation/Motion";
export default function Page() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Hall />
        <Tracks />
        <Timeline />
        <Rewards />
        <Grounds />
        <FAQ />
      </main>
      <Archives />
      <Motion />
    </>
  );
}
