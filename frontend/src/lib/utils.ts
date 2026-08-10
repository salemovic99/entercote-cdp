import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Zero-pads an index into the brand's two-digit numeral form (01, 02, …).
 * Used for the gold section numerals and reservation step counters.
 */
export function ordinal(index: number): string {
  return String(index + 1).padStart(2, "0");
}
