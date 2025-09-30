import { cn } from "@/lib/cn";
import { ButtonHTMLAttributes } from "react";
export default function Button({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>){
  return <button className={cn("inline-flex items-center justify-center rounded-lg px-4 py-2 font-medium text-white bg-[rgb(var(--brand))] hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-white/40 disabled:opacity-50", className)} {...props} />;
}
