"use client";
import SafeImage from "@/components/primitives/SafeImage";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useState } from "react";

const TABS = [
  {id:"dining",label:"Dining",   copy:"Chef-led seaside dining & sunset grills.",                  img:"https://images.unsplash.com/photo-1473116763249-2faaef81ccda"},
  {id:"wellness",label:"Wellness", copy:"Spa cabanas, yoga decks, hammocks under palms.",          img:"https://images.unsplash.com/photo-1506126613408-eca07ce68773"},
  {id:"adventure",label:"Adventure",copy:"Reef snorkels, paddle boards, island hikes.",            img:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e"}
] as const;

export default function FeatureTabs(){
  const [active, setActive] = useState("dining");
  const a = TABS.find(t => t.id === active)!;
  return (
    <section id="features" data-section className="relative h-dvh snap-start grid place-items-center px-4 sm:px-6 overflow-hidden text-white">
      <div className="absolute inset-0 -z-10">
        <SafeImage src={`${a.img}?q=80&w=2400&auto=format&fit=crop`} alt="bg" fill className="object-cover" priority/>
        <div className="absolute inset-0 bg-black/35"/>
        <div className="absolute inset-x-0 bottom-0 h-40" style={{backgroundImage:"linear-gradient(to top, rgba(0,0,0,.55), transparent)"}}/>
        <div className="absolute inset-0" style={{WebkitMaskImage:"linear-gradient(to right, transparent, black 12%, black 88%, transparent)"}}/>
      </div>

      <div className="max-w-4xl mx-auto w-full px-2 sm:px-4 text-center">
        <h2 className="text-[var(--s2)] font-bold">Highlights</h2>

        <div className="mt-6 flex justify-center">
          <Tabs value={active} onValueChange={setActive}>
            <TabsList>
              {TABS.map(t => <TabsTrigger key={t.id} value={t.id}>{t.label}</TabsTrigger>)}
            </TabsList>
          </Tabs>
        </div>

        <p className="mt-5 max-w-[60ch] mx-auto text-white/85 text-[var(--s0)] leading-relaxed px-2">{a.copy}</p>
      </div>
    </section>
  );
}
