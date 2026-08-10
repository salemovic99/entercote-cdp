import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { whatsapp } from "@/data/contact";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * Floating WhatsApp button.
 *
 * Docks to the reading-end edge above the fold line, so it never covers the
 * language switcher or the reserve button in either direction. Rendered only
 * when a number is configured — see the note in `data/contact.ts`; setting the
 * export to `null` removes it cleanly.
 *
 * Kept in brand: black stroke, zero radius, hard block offset that collapses
 * on press, green ground inverting to gold. It is not the stock green circle.
 */
export function WhatsAppButton({ dict }: { dict: Dictionary }) {
  if (!whatsapp) return null;

  return (
    <a
      href={`https://wa.me/${whatsapp.dial}`}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={dict.footer.whatsapp}
      className={[
        "fixed bottom-5 end-5 z-40 inline-flex size-14 items-center justify-center sm:bottom-8 sm:end-8",
        "u-block border-3 border-ink bg-green text-paper",
        "transition-[background-color,color,transform,box-shadow] duration-150",
        "ease-[cubic-bezier(0.22,0.61,0.36,1)]",
        "hover:bg-gold hover:text-ink focus-visible:bg-gold focus-visible:text-ink",
        "active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
        "rtl:active:-translate-x-[3px]",
      ].join(" ")}
    >
      <WhatsAppIcon size={26} />
    </a>
  );
}
