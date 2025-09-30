"use client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import Textarea from "@/components/ui/textarea";
import Label from "@/components/ui/label";
import { useEffect, useState } from "react";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  dates: z.string().optional(),
  guests: z.string().optional(),
  message: z.string().min(5, "Tell us a bit more")
});
type Form = z.infer<typeof schema>;

export default function Inquiry(){
  const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : new URLSearchParams();
  const [status, setStatus] = useState<"idle"|"ok"|"error">("idle");
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm<Form>({ resolver: zodResolver(schema) });

  useEffect(()=>{
    const d = params.get("dates"); const g = params.get("guests");
    if (d) setValue("dates", d);
    if (g) setValue("guests", g);
  },[]);

  async function onSubmit(data: Form){
    setStatus("idle");
    const res = await fetch("/api/inquiry", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(data) });
    const js = await res.json();
    setStatus(res.ok ? "ok" : "error");
  }

  return (
    <section id="inquiry" data-section className="h-dvh snap-start grid place-items-center px-4 sm:px-6">
      <div className="w-full max-w-xl">
        <h2 className="text-3xl md:text-5xl font-bold text-center">Inquire</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-3">
          <div className="grid gap-1">
            <Label htmlFor="name">Name</Label>
            <Input id="name" {...register("name")} />
            {errors.name && <p className="text-red-300 text-sm">{errors.name.message}</p>}
          </div>
          <div className="grid gap-1">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" {...register("email")} />
            {errors.email && <p className="text-red-300 text-sm">{errors.email.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1">
              <Label htmlFor="dates">Dates</Label>
              <Input id="dates" placeholder="YYYY-MM-DD to YYYY-MM-DD" {...register("dates")} />
            </div>
            <div className="grid gap-1">
              <Label htmlFor="guests">Guests</Label>
              <Input id="guests" placeholder="2 adults" {...register("guests")} />
            </div>
          </div>
          <div className="grid gap-1">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" placeholder="+63 ..." {...register("phone")} />
          </div>
          <div className="grid gap-1">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" rows={4} {...register("message")} />
            {errors.message && <p className="text-red-300 text-sm">{errors.message.message}</p>}
          </div>
          <Button disabled={isSubmitting}>{isSubmitting ? "Sending..." : "Send inquiry"}</Button>
          {status==="ok" && <p className="text-emerald-300 text-sm">Thanks! We received your inquiry.</p>}
          {status==="error" && <p className="text-red-300 text-sm">Sorry, something went wrong. Please try again.</p>}
        </form>
      </div>
    </section>
  );
}
