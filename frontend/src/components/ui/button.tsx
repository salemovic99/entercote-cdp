import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * The brand button.
 *
 * Restyled at the variant level rather than patched per call site, so nothing
 * downstream ever needs to override it. Three rules define the shape language:
 * zero radius, a real stroke on every variant, and a hover that **inverts**
 * ground and ink rather than tinting them.
 *
 * `solid` and `outline` carry a hard block offset. It falls on the reading-end
 * side automatically — `.u-block` is flipped for RTL in `globals.css`.
 */
const buttonVariants = cva(
  cn(
    "group relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap",
    "font-sans text-[0.6875rem] font-medium uppercase tracking-[0.22em]",
    "border-3 transition-[background-color,color,border-color,transform,box-shadow]",
    "duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)]",
    "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-gold",
    "disabled:pointer-events-none disabled:opacity-45",
    // Arabic sets in its own face and cannot carry the Latin tracking.
    "[&:lang(ar)]:tracking-normal [&:lang(ar)]:text-xs",
  ),
  {
    variants: {
      variant: {
        /** Green ground, white ink. Inverts to white ground, green ink. */
        solid: cn(
          "u-block border-black bg-green text-white",
          "hover:bg-white hover:text-green focus-visible:bg-white focus-visible:text-green",
          "active:translate-x-px active:translate-y-px active:shadow-none",
        ),
        /** White ground, green ink. Inverts to green ground, white ink. */
        outline: cn(
          "u-block border-black bg-white text-green",
          "hover:bg-green hover:text-white focus-visible:bg-green focus-visible:text-white",
          "active:translate-x-px active:translate-y-px active:shadow-none",
        ),
        /** For use on green or black grounds. Gold stroke, white ink. */
        onDark: cn(
          "border-gold bg-transparent text-white",
          "hover:bg-gold hover:text-black focus-visible:bg-gold focus-visible:text-black",
        ),
        /** Gold ground — reserved for the single primary CTA on a dark ground. */
        gold: cn(
          "border-gold bg-gold text-black",
          "hover:bg-transparent hover:text-gold focus-visible:bg-transparent focus-visible:text-gold",
        ),
        /** Rule-only link, for tertiary actions. */
        ghost: cn(
          "border-transparent bg-transparent text-current",
          "hover:border-b-gold focus-visible:border-b-gold",
        ),
      },
      size: {
        sm: "h-10 px-4",
        md: "h-12 px-6",
        lg: "h-14 px-8 text-xs",
      },
    },
    defaultVariants: { variant: "solid", size: "md" },
  },
);

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Renders the child element instead of a `<button>` — use for `<Link>`. */
    asChild?: boolean;
  };

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Component = asChild ? Slot : "button";

  return (
    <Component className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}

export { buttonVariants };
