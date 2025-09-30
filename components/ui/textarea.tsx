import { cn } from "@/lib/cn";
import { TextareaHTMLAttributes, forwardRef } from "react";
const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(function Textarea({ className, ...props }, ref){
  return <textarea ref={ref} className={cn("px-3 py-2 rounded-lg border border-white/10 bg-white/5 text-sm outline-none focus:ring-2 focus:ring-white/30", className)} {...props} />;
});
export default Textarea;
