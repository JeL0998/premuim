import { cn } from "@/lib/cn";
import { InputHTMLAttributes, forwardRef } from "react";
const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(function Input({ className, ...props }, ref){
  return <input ref={ref} className={cn("px-3 py-2 rounded-lg border border-white/10 bg-white/5 text-sm outline-none focus:ring-2 focus:ring-white/30", className)} {...props} />;
});
export default Input;
