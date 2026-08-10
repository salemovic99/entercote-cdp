"use client";

import * as SheetPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Edge-anchored panel, used for the mobile navigation.
 *
 * `side="end"` is the one to reach for: it docks to the reading-end edge, so
 * the panel enters from the right in English and the left in Arabic without
 * the call site knowing which. The slide keyframes read their offset from a
 * `[dir]`-scoped custom property (see `globals.css`), so there is no physical
 * `from-right` class anywhere in the component.
 */

export const Sheet = SheetPrimitive.Root;
export const SheetTrigger = SheetPrimitive.Trigger;
export const SheetClose = SheetPrimitive.Close;
export const SheetTitle = SheetPrimitive.Title;
export const SheetDescription = SheetPrimitive.Description;

type SheetContentProps = React.ComponentProps<typeof SheetPrimitive.Content> & {
  side?: "start" | "end" | "top" | "bottom";
  /** Accessible name for the close control. */
  closeLabel: string;
};

const sideStyles: Record<NonNullable<SheetContentProps["side"]>, string> = {
  end: "inset-y-0 end-0 h-full w-full max-w-sm border-s-3 border-black brand-panel-inline",
  start: "inset-y-0 start-0 h-full w-full max-w-sm border-e-3 border-black brand-panel-inline-start",
  top: "inset-x-0 top-0 border-b-3 border-black brand-panel-top",
  bottom: "inset-x-0 bottom-0 border-t-3 border-black brand-panel-bottom",
};

export function SheetContent({
  className,
  children,
  side = "end",
  closeLabel,
  ...props
}: SheetContentProps) {
  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Overlay className="brand-overlay fixed inset-0 z-50 bg-black/70" />
      <SheetPrimitive.Content
        className={cn(
          "fixed z-50 flex flex-col gap-0 bg-green text-white",
          sideStyles[side],
          className,
        )}
        {...props}
      >
        {children}

        <SheetPrimitive.Close
          className={cn(
            "absolute top-6 end-6 inline-flex size-11 items-center justify-center",
            "border border-gold/50 text-gold transition-colors duration-200",
            "hover:bg-gold hover:text-black focus-visible:bg-gold focus-visible:text-black",
          )}
        >
          <X size={18} strokeWidth={1.5} aria-hidden="true" />
          <span className="sr-only">{closeLabel}</span>
        </SheetPrimitive.Close>
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  );
}
