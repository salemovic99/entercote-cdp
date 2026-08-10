import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * The brutalist button.
 *
 * Three rules define it: zero radius, a 3px black stroke on every variant, and
 * a hover that **inverts** ground and ink rather than tinting them. The solid
 * block shadow is the pressable affordance — it collapses on `:active` while
 * the button shifts into its own shadow, so a press reads physically.
 */
const buttonVariants = cva(
  cn(
    "group relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap",
    "border-3 border-ink font-mono text-xs font-medium uppercase tracking-[0.02em]",
    "transition-[background-color,color,border-color,transform,box-shadow]",
    "duration-150 ease-[cubic-bezier(0.22,0.61,0.36,1)]",
    "focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-accent",
    "disabled:pointer-events-none disabled:opacity-45",
    // Arabic sets in its own face; the mono face has no Arabic coverage.
    "[&:lang(ar)]:font-[family-name:var(--font-arabic)] [&:lang(ar)]:normal-case",
  ),
  {
    variants: {
      variant: {
        /** Primary. Bordeaux ground, white ink; inverts to black on hover. */
        accent: cn(
          "u-block bg-accent text-accent-ink",
          "hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper",
          "active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
          "rtl:active:-translate-x-[3px]",
        ),
        /** Secondary. White ground, black ink; inverts to bordeaux on hover. */
        outline: cn(
          "u-block bg-paper text-ink",
          "hover:bg-accent hover:text-accent-ink focus-visible:bg-accent focus-visible:text-accent-ink",
          "active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
          "rtl:active:-translate-x-[3px]",
        ),
        /** Solid black. For the highest-priority action on a light panel. */
        solid: cn(
          "u-block bg-ink text-paper",
          "hover:bg-accent hover:text-accent-ink focus-visible:bg-accent focus-visible:text-accent-ink",
          "active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
          "rtl:active:-translate-x-[3px]",
        ),
        /** For use on a black ground. */
        onDark: cn(
          "border-paper bg-transparent text-paper",
          "hover:bg-paper hover:text-ink focus-visible:bg-paper focus-visible:text-ink",
        ),
        /** Rule-only, for tertiary actions. */
        ghost: cn(
          "border-transparent bg-transparent text-ink",
          "hover:text-accent focus-visible:text-accent",
        ),
      },
      size: {
        sm: "h-10 px-4",
        md: "h-12 px-6",
        lg: "h-14 px-8 text-sm",
      },
    },
    defaultVariants: { variant: "accent", size: "md" },
  },
);

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Renders the child element instead of a `<button>` — use for `<Link>`. */
    asChild?: boolean;
  };

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Component = asChild ? Slot : "button";

  return <Component className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { buttonVariants };
