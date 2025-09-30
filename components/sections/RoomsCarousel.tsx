"use client";
import SectionShell from "@/components/sections/SectionShell";
import { m } from "framer-motion";
import SafeImage from "@/components/primitives/SafeImage";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const ROOMS = [
  {t:"Premier Cliff",d:"Panoramic view · King bed",p:"₱9,800 / night",img:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"},
  {t:"Seaview Villa",d:"King bed · Balcony · Breakfast",p:"₱7,500 / night",img:"https://images.unsplash.com/photo-1505691723518-36a5ac3b2aad"},
  {t:"Garden Suite",d:"Queen bed · Patio · Breakfast",p:"₱6,200 / night",img:"https://images.unsplash.com/photo-1505691938895-1758d7feb511"},
  {t:"Family Loft",d:"2 Beds · Living area",p:"₱8,900 / night",img:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"}
] as const;

export default function RoomsCarousel(){
  const [emblaRef] = useEmblaCarousel(
    { loop:true, align:"center", containScroll:"keepSnaps", inViewThreshold:.7, slidesToScroll:1, startIndex:0 },
    [Autoplay({delay:4500})]
  );

  return (
    <SectionShell id="rooms">
      <div className="max-w-6xl mx-auto">
        <m.h2 initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="text-3xl md:text-5xl font-bold text-center">
          Suites & Villas
        </m.h2>

        <div className="mt-8 overflow-hidden fade-edges rounded-2xl px-[7vw]" ref={emblaRef}>
          <div className="flex gap-4 sm:gap-5 md:gap-6 py-2">
            {ROOMS.map((r,i)=>(
              <article key={r.t}
                className="relative shrink-0 basis-[92%] xs:basis-[82%] sm:basis-[70%] md:basis-[58%] lg:basis-[50%] xl:basis-[44%] rounded-3xl overflow-hidden border card-surface"
              >
                <div className="relative aspect-[16/10]">
                  <SafeImage
                    src={`${r.img}?q=80&w=2000&auto=format&fit=crop`}
                    alt={r.t} fill className="object-cover"
                    priority={i<2}
                    sizes="(max-width:640px)92vw,(max-width:768px)70vw,(max-width:1024px)58vw,44vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold">{r.t}</h3>
                  <p className="mt-2 text-white/80">{r.d}</p>
                  <div className="mt-4 inline-flex px-3 py-1 rounded-full bg-white/10 border">{r.p}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
