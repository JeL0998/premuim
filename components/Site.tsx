import ClientOnly from "@/components/ClientOnly";
import ViewProgress from "@/components/motion/ViewProgress";
import Header from "@/components/sections/Header";
import DotNav from "@/components/sections/DotNav";
import SnapPage from "@/components/SnapPage";
import Hero from "@/components/sections/Hero";
import RoomsCarousel from "@/components/sections/RoomsCarousel";
import FeatureTabs from "@/components/sections/FeatureTabs";
import ActivitiesCarousel from "@/components/sections/ActivitiesCarousel";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Location from "@/components/sections/Location";
import Inquiry from "@/components/sections/Inquiry";

export default function Site(){
  return (
    <>
      <Header />
      <ClientOnly><ViewProgress/></ClientOnly>
      <ClientOnly><DotNav/></ClientOnly>
      <SnapPage>
        {/* v2 sections retained & enhanced */}
        <Hero />
        <RoomsCarousel />
        <FeatureTabs />
        <ActivitiesCarousel />
        {/* v3 additions */}
        <Testimonials />
        <FAQ />
        <Location />
        <Inquiry />
      </SnapPage>
    </>
  );
}
