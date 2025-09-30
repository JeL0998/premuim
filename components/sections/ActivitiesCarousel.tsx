"use client";
import SectionShell from "@/components/sections/SectionShell";
import SafeImage from "@/components/primitives/SafeImage";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const DATA = [
  ["Snorkeling Reef Tour","Discover corals and sea turtles.","https://images.unsplash.com/photo-1507525428034-b723cf961d3e"],
  ["Sunset Cruise","Golden hour sails with refreshments.","https://images.unsplash.com/photo-1468413253725-0d5181091126"],
  ["Island Hike","Explore lush trails and hidden coves.","https://images.unsplash.com/photo-1469474968028-56623f02e42e"],
  ["Paddle Boarding","Calm lagoon perfect for beginners.","https://images.unsplash.com/photo-1493558103817-58b2924bce98"]
] as const;

export default function ActivitiesCarousel(){
  const [emblaRef] = useEmblaCarousel(
    { loop:true, align:"center", containScroll:"keepSnaps", inViewThreshold:.7, slidesToScroll:1, startIndex:0 },
    [Autoplay({delay:4000})]
  );
  return (
    <SectionShell id="activities">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center">Activities</h2>

        <div className="relative mt-8 overflow-hidden fade-edges rounded-2xl px-[7vw]" ref={emblaRef}>
          <div className="flex gap-4 sm:gap-5 md:gap-6">
            {DATA.map(([t,d,src])=>(
              <article key={t} className="relative shrink-0 basis-[92%] xs:basis-[72%] sm:basis-[56%] md:basis-[48%] lg:basis-[42%] rounded-2xl overflow-hidden border card-surface">
                <div className="relative aspect-[4/3]">
                  <SafeImage
                    src={`${src}?q=80&w=1400&auto=format&fit=crop`} alt={t} fill className="object-cover"
                    sizes="(max-width:640px)92vw,(max-width:768px)56vw,(max-width:1024px)48vw,42vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{t}</h3>
                  <p className="mt-2 text-white/80">{d}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
