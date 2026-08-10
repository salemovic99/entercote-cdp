"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { useDirection } from "@/hooks/useDirection";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { easeCurtain } from "@/lib/motion";

/**
 * Global route-change curtain.
 *
 * The sequence is: black curtain wipes across → a gold rule sweeps through →
 * the CdP monogram holds → the curtain clears to reveal the new page.
 *
 * It runs on arrival rather than on departure. The App Router unmounts the old
 * tree before an exit animation could finish, so an `AnimatePresence` exit on
 * the page itself would be cut short; driving the curtain from a pathname
 * change instead gives a reliable, uninterrupted wipe.
 *
 * The wipe direction follows the language: the curtain enters from the start
 * edge and leaves through the end edge, which is left → right in English and
 * right → left in Arabic.
 */
export function CinematicPageTransition() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const { sign } = useDirection();

  // `runId` only ever increments, so each sweep gets a unique key and a new
  // run can never collide with the exit animation of the previous one.
  const [run, setRun] = useState({ id: 0, visible: false });
  // The first paint is a fresh page load, not a route change — the browser
  // already showed a blank frame, so a curtain on top of it just adds delay.
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setRun((previous) => ({ id: previous.id + 1, visible: true }));
  }, [pathname]);

  if (reduced) return null;

  return (
    <AnimatePresence>
      {run.visible && (
        <motion.div
          key={run.id}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-ink"
          // Enters from the start edge, exits through the end edge, so the
          // page reads as being swept aside in the reading direction.
          initial={{ x: `${-100 * sign}%` }}
          animate={{ x: "0%" }}
          exit={{ x: `${100 * sign}%` }}
          transition={{ duration: 0.62, ease: easeCurtain }}
          onAnimationComplete={() => setRun((previous) => ({ ...previous, visible: false }))}
        >
          {/* Gold rule sweeping through the curtain. Gold, not green:
              green on black is 2.54:1 and would barely register. */}
          <motion.span
            className="absolute inset-x-0 top-1/2 h-1 bg-gold"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: easeCurtain, delay: 0.1 }}
            style={{ transformOrigin: sign === 1 ? "left" : "right" }}
          />

          <motion.span
            className="relative block"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: easeCurtain, delay: 0.12 }}
          >
            <Image
              src="/brand/symbol-white.png"
              alt=""
              width={300}
              height={376}
              priority
              className="h-16 w-auto"
            />
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
