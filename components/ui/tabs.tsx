"use client";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/cn";

export const Tabs = TabsPrimitive.Root;
export const TabsList = ({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) => (
  <TabsPrimitive.List className={cn("inline-flex gap-2 rounded-full bg-white/10 p-1", className)} {...props}/>
);
export const TabsTrigger = ({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) => (
  <TabsPrimitive.Trigger className={cn("px-3 py-1.5 text-sm font-medium rounded-full data-[state=active]:bg-white/20", className)} {...props}/>
);
export const TabsContent = TabsPrimitive.Content;
