"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

export function Sheet({ children }: { children: React.ReactNode }){ return <Dialog.Root>{children}</Dialog.Root>; }
export const SheetTrigger = Dialog.Trigger;

export function SheetContent({ children }: { children: React.ReactNode }){
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 bg-black/50" />
      <Dialog.Content className={cn("fixed top-0 right-0 h-full w-[86%] max-w-sm bg-[#0b1222] border-l border-white/10 p-4")}>
        <div className="flex justify-end">
          <Dialog.Close className="rounded-lg border border-white/10 bg-white/5 p-2">
            <X className="h-5 w-5"/>
          </Dialog.Close>
        </div>
        {children}
      </Dialog.Content>
    </Dialog.Portal>
  );
}
