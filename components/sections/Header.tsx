"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { m, AnimatePresence } from "framer-motion";
import { Menu } from "lucide-react";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";

const LINKS = [
  ["rooms","Rooms"],["features","Highlights"],["activities","Activities"],
  ["testimonials","Testimonials"],["faq","FAQ"],["location","Location"],["inquiry","Contact"]
] as const;

export default function Header(){
  const [vis,setVis]=useState(false), [scr,setScr]=useState(false);
  const [d,setD]=useState(""), [g,setG]=useState(""); const r=useRouter();

  useEffect(()=>{
    const root = document.getElementById("snap") || undefined;
    const hero = document.getElementById("hero");
    const on = () => { const y = (document.getElementById("snap")?.scrollTop) ?? window.scrollY; setScr(y > 8); };
    const io = new IntersectionObserver(es => es.forEach(e => setVis(!(e.isIntersecting && e.intersectionRatio > .5))),
                                        { root: root as any, threshold:[.5]});
    if (hero) io.observe(hero);
    (root||window).addEventListener("scroll", on, { passive: true } as any);
    return ()=>{ io.disconnect(); (root||window).removeEventListener("scroll", on as any); };
  },[]);

  function to(id:string){
    const el = document.getElementById(id);
    const root = (document.getElementById("snap") as HTMLElement) || window as any;
    if(!el) return;
    root.scrollTo({ top: (el as HTMLElement).offsetTop, behavior:"smooth" });
  }
  function submit(e:React.FormEvent){
    e.preventDefault();
    const p = new URLSearchParams();
    if(d) p.set("dates", d);
    if(g) p.set("guests", g);
    r.push("/#inquiry" + (p.toString() ? ("?" + p.toString()) : ""));
  }

  return (
    <m.header
      initial={false}
      animate={{
        opacity: vis ? 1 : 0, y: vis ? 0 : -12,
        backgroundColor: scr ? "rgba(17,25,40,.72)" : "rgba(17,25,40,.35)",
        backdropFilter: scr ? "blur(12px)" : "blur(6px)",
        borderBottomColor: "rgba(255,255,255,.08)"
      }}
      className="fixed top-0 left-0 right-0 z-50 border-b text-white"
      style={{ pointerEvents: vis ? "auto" : "none" }}
    >
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <button onClick={()=>to("hero")} className="font-bold tracking-wide text-[var(--s0)]">Azure Cove</button>

        <nav className="ml-auto hidden md:flex items-center gap-4 text-sm">
          {LINKS.map(([id,l])=> <button key={id} onClick={()=>to(id)} className="hover:opacity-90">{l}</button>)}
        </nav>

        <form onSubmit={submit} className="ml-2 hidden sm:flex items-center gap-2">
          <Input value={d} onChange={e=>setD(e.target.value)} placeholder="Dates"/>
          <Input value={g} onChange={e=>setG(e.target.value)} placeholder="Guests"/>
          <Button>Book</Button>
        </form>

        <div className="ml-auto md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <button className="rounded-lg border border-white/10 bg-white/5 p-2">
                <Menu className="h-5 w-5"/>
              </button>
            </SheetTrigger>
            <SheetContent>
              <div className="mx-auto max-w-6xl py-3">
                <div className="grid gap-3">
                  {LINKS.map(([id,l])=> <button key={id} onClick={()=>to(id)} className="text-left py-2">{l}</button>)}
                </div>
                <form onSubmit={submit} className="mt-4 grid grid-cols-2 gap-2">
                  <Input value={d} onChange={e=>setD(e.target.value)} placeholder="Dates" className="col-span-2"/>
                  <Input value={g} onChange={e=>setG(e.target.value)} placeholder="Guests" className="col-span-2"/>
                  <Button className="col-span-2">Book</Button>
                </form>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </m.header>
  );
}
