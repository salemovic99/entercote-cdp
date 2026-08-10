/**
 * Brand contact details.
 *
 * The unified number is real, supplied by the brand. Per-branch numbers are
 * still placeholders in `locations.ts`.
 */
export const unifiedPhone = {
  /** As displayed. */
  display: "920018998",
  /** As dialled — digits only, for the `tel:` href. */
  dial: "920018998",
} as const;

/**
 * WhatsApp.
 *
 * REPLACE BEFORE LAUNCH. `wa.me` needs a full international number with the
 * country code and no `+` or spaces — e.g. `9665XXXXXXXX`. The 920 unified
 * line below is a Saudi service number and will NOT open a WhatsApp chat; it
 * is here so the button renders in the right place. Set `dial` to the real
 * WhatsApp business number, or set the whole export to `null` to hide the
 * floating button entirely.
 */
export const whatsapp: { dial: string } | null = {
  dial: "920018998",
};
