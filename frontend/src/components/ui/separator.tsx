import * as SeparatorPrimitive from "@radix-ui/react-separator";
import * as React from "react";

import { cn } from "@/lib/utils";

type SeparatorProps = React.ComponentProps<typeof SeparatorPrimitive.Root> & {
  /** `hair` is the gold 1px rule; `rule` is the 3px structural stroke. */
  weight?: "hair" | "rule";
};

/**
 * The two rule weights the design system allows. Anything else is a mistake.
 */
export function Separator({
  className,
  orientation = "horizontal",
  weight = "hair",
  decorative = true,
  ...props
}: SeparatorProps) {
  return (
    <SeparatorPrimitive.Root
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "shrink-0",
        weight === "hair" ? "bg-gold/38" : "bg-black",
        orientation === "horizontal"
          ? weight === "hair"
            ? "h-px w-full"
            : "h-[3px] w-full"
          : weight === "hair"
            ? "w-px self-stretch"
            : "w-[3px] self-stretch",
        className,
      )}
      {...props}
    />
  );
}
