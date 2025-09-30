"use client";
import SectionShell from "@/components/sections/SectionShell";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const REVIEWS = [
  ["Marisol P.","The sunset cruise was unforgettable!",5],
  ["Kenji A.","Rooms are spotless and the staff is superb.",5],
  ["Ava R.","Loved the yoga deck and spa cabanas.",5],
  ["Dylan C.","Crystal waters, great snorkeling.",4]
] as const;

export default function Testimonials(){
  const [ref] = useEmblaCarousel({ loop:true, align:"center", containScroll:"keepSnaps" }, [Autoplay({delay:4200})]);
  return (
    <SectionShell id="testimonials">
      <div className="max-w-5xl mx-auto w-full">
        <h2 className="text-3xl md:text-5xl font-bold text-center">Testimonials</h2>
        <div className="mt-8 overflow-hidden fade-edges rounded-2xl px-[8vw]" ref={ref}>
          <div className="flex gap-6 md:gap-8 py-2">
            {REVIEWS.map(([n,txt,stars],i)=> (
              <blockquote key={i} className="shrink-0 basis-[92%] sm:basis-[70%] md:basis-[56%] lg:basis-[46%] rounded-2xl border card-surface p-6">
                <div className="text-yellow-300">{Array.from({length:stars}).map((_,i)=>"★").join("")}</div>
                <p className="mt-3 text-white/90">“{txt}”</p>
                <footer className="mt-4 text-white/60">— {n}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
