import type { LocalizedText } from "./types";

/**
 * Reservation options.
 *
 * CONTENT RULE (§35): the brand has not supplied real service hours, so the
 * slots below are **provisional**. They are functional UI rather than a
 * published claim, but they do imply opening hours — replace `timeSlots` with
 * the real service windows before launch. This is the only place they are
 * defined.
 */
export const timeSlots: readonly string[] = [
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
] as const;

/** Party sizes offered in the picker. `6+` routes larger parties to contact. */
export const partySizes: readonly string[] = ["1", "2", "3", "4", "5", "6+"] as const;

export type ReservationDraft = {
  locationId: string;
  date: string;
  time: string;
  partySize: string;
  firstName: string;
  lastName: string;
  email: string;
  /** Free-form: entered as typed, including any country code. */
  phone: string;
};

export type ReservationResult =
  | { status: "ok"; reference: string }
  | { status: "not-configured" }
  | { status: "error"; message: LocalizedText };

/**
 * Submits a reservation.
 *
 * There is no booking backend yet, so this deliberately reports
 * `not-configured` rather than pretending to succeed — a form that shows a
 * confirmation while silently discarding the booking is worse than one that
 * says it cannot take it.
 *
 * To go live, replace the body with the real call (a route handler, or the
 * booking provider's API) and return `{ status: "ok", reference }`. Nothing in
 * the UI needs to change: it already renders all three outcomes.
 */
export async function submitReservation(draft: ReservationDraft): Promise<ReservationResult> {
  // The draft is complete and validated by the time it reaches here; it is
  // simply not sent anywhere yet.
  void draft;
  return { status: "not-configured" };
}
