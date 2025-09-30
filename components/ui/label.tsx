import { cn } from "@/lib/cn";
import { LabelHTMLAttributes } from "react";
export default function Label({ className, ...props }: LabelHTMLAttributes<HTMLLabelElement>){
  return <label className={cn("text-sm font-medium text-white/90", className)} {...props} />;
}
