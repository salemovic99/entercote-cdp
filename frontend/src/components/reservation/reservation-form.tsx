"use client";

import { ArrowRight, CalendarDays, Clock, MapPin } from "lucide-react";
import { useId, useMemo, useState } from "react";

import type { Location } from "@/data/locations";
import {
  partySizes,
  submitReservation,
  timeSlots,
  type ReservationResult,
} from "@/data/reservation";
import { useDirection } from "@/hooks/useDirection";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";

type ReservationFormProps = {
  branches: readonly Location[];
  locale: Locale;
  dict: Dictionary;
};

/**
 * The reservation form.
 *
 * An 8/4 split: a `1. DETAILS` form beside a `2. SUMMARY` sidebar that updates
 * live from the form's state. Every control is a real, labelled input — the
 * location and party pickers are radio groups styled through `peer-checked`,
 * so they stay keyboard-navigable and announce as radios rather than being
 * divs with click handlers.
 *
 * There is no booking backend yet. `submitReservation` reports that honestly
 * instead of showing a false confirmation; see the note in `data/reservation.ts`
 * for the single place to wire a real endpoint.
 */
export function ReservationForm({ branches, locale, dict }: ReservationFormProps) {
  const fieldId = useId();
  const { isRtl } = useDirection();

  const [locationId, setLocationId] = useState(branches[0]?.id ?? "");
  const [date, setDate] = useState("");
  const [time, setTime] = useState(timeSlots[0]);
  const [partySize, setPartySize] = useState("2");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [state, setState] = useState<"idle" | "submitting">("idle");
  /** Single line shown in the live region: validation or submission outcome. */
  const [notice, setNotice] = useState("");

  const selectedBranch = branches.find((branch) => branch.id === locationId);

  // Formatted only once a date exists, so the first client render matches the
  // server's and no locale-dependent string is produced during hydration.
  const formattedDate = useMemo(() => {
    if (!date) return null;
    const parsed = new Date(`${date}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return null;
    return new Intl.DateTimeFormat(locale === "ar" ? "ar" : "en-GB", {
      day: "numeric",
      month: "short",
      // Pinned to Gregorian: some Arabic locales default to the Hijri calendar,
      // which would not match the date the visitor picked.
      calendar: "gregory",
    }).format(parsed);
  }, [date, locale]);

  const complete =
    Boolean(locationId) &&
    Boolean(date) &&
    Boolean(time) &&
    Boolean(partySize) &&
    firstName.trim() !== "" &&
    lastName.trim() !== "" &&
    email.trim() !== "" &&
    phone.trim() !== "";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "submitting") return;

    // The `required` attributes mean the browser blocks submit and focuses the
    // first invalid field before this runs. This is the backstop.
    if (!complete) {
      setNotice(dict.reservation.required);
      return;
    }

    setState("submitting");
    setNotice("");

    const outcome: ReservationResult = await submitReservation({
      locationId,
      date,
      time,
      partySize,
      firstName,
      lastName,
      email,
      phone,
    });

    setState("idle");
    setNotice(
      outcome.status === "not-configured"
        ? dict.reservation.unavailable
        : outcome.status === "error"
          ? outcome.message[locale]
          : outcome.reference,
    );
  }

  const inputClass = cn(
    "w-full border-3 border-ink bg-paper px-4 py-3.5 font-mono text-xs uppercase",
    "transition-colors duration-150 outline-none",
    "focus:bg-ink focus:text-paper focus:placeholder:text-paper/50",
    "placeholder:text-muted/60",
    "[&:lang(ar)]:font-[family-name:var(--font-arabic)] [&:lang(ar)]:normal-case",
  );

  return (
    <form onSubmit={handleSubmit} className="grid gap-0 lg:grid-cols-12">
      {/* ---- 1. DETAILS ---------------------------------------------------- */}
      <div className="flex flex-col border-b-3 border-ink lg:col-span-8 lg:border-e-3 lg:border-b-0">
        <h3 className="u-bar flex items-center gap-3 border-b-3 border-ink px-5 py-3.5 text-lg sm:text-xl">
          <span className="u-numeral font-mono text-sm font-normal">01</span>
          {dict.reservation.detailsBar}
        </h3>

        {/* Branch picker. */}
        <fieldset className="border-b-3 border-ink">
          <legend className="sr-only">{dict.reservation.selectLocation}</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2">
            {branches.map((branch) => (
              <label
                key={branch.id}
                className={cn(
                  "group relative flex cursor-pointer flex-col gap-2 p-6",
                  "border-ink transition-colors duration-150",
                  "border-b-3 sm:even:border-s-3",
                  "has-[:checked]:bg-ink has-[:checked]:text-paper",
                  "hover:bg-paper-2 has-[:checked]:hover:bg-ink",
                )}
              >
                <input
                  type="radio"
                  name={`${fieldId}-location`}
                  value={branch.id}
                  checked={locationId === branch.id}
                  onChange={() => setLocationId(branch.id)}
                  className="peer sr-only"
                />

                <span className="flex items-start justify-between gap-3">
                  <span className="u-headline text-lg">{branch.name[locale]}</span>
                  <MapPin
                    size={18}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-accent"
                  />
                </span>

                <span className="u-meta-sm opacity-70">{branch.address[locale]}</span>

                {/* The radio itself, drawn rather than native so it matches
                    the 3px stroke language. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-auto flex size-6 items-center justify-center border-3",
                    "border-ink transition-colors duration-150",
                    "group-has-[:checked]:border-paper",
                  )}
                >
                  <span className="hidden size-2.5 bg-paper group-has-[:checked]:block" />
                </span>

              </label>
            ))}
          </div>
        </fieldset>

        {/* Date and time. */}
        <div className="grid grid-cols-1 border-b-3 border-ink sm:grid-cols-2">
          <div className="flex flex-col gap-2 border-b-3 border-ink p-5 sm:border-e-3 sm:border-b-0">
            <label htmlFor={`${fieldId}-date`} className="u-meta text-accent">
              {dict.reservation.selectDate}
            </label>
            <div className="relative flex items-center">
              <CalendarDays
                size={18}
                strokeWidth={2}
                aria-hidden="true"
                className="pointer-events-none absolute start-4 text-ink"
              />
              <input
                id={`${fieldId}-date`}
                type="date"
                required
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className={cn(inputClass, "ps-12")}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 p-5">
            <label htmlFor={`${fieldId}-time`} className="u-meta text-accent">
              {dict.reservation.selectTime}
            </label>
            <div className="relative flex items-center">
              <Clock
                size={18}
                strokeWidth={2}
                aria-hidden="true"
                className="pointer-events-none absolute start-4 text-ink"
              />
              <select
                id={`${fieldId}-time`}
                required
                value={time}
                onChange={(event) => setTime(event.target.value)}
                className={cn(inputClass, "ps-12 appearance-none")}
              >
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Party size. */}
        <fieldset className="flex flex-col gap-3 border-b-3 border-ink p-5">
          <legend className="u-meta text-accent">{dict.reservation.partySize}</legend>
          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
            {partySizes.map((size) => (
              <label key={size} className="cursor-pointer">
                <input
                  type="radio"
                  name={`${fieldId}-party`}
                  value={size}
                  checked={partySize === size}
                  onChange={() => setPartySize(size)}
                  className="peer sr-only"
                />
                <span
                  className={cn(
                    "flex size-16 shrink-0 items-center justify-center border-3 border-ink",
                    "u-headline text-xl transition-colors duration-150",
                    "peer-checked:bg-ink peer-checked:text-paper",
                    "peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2",
                    "peer-focus-visible:outline-accent",
                    "hover:bg-paper-2 peer-checked:hover:bg-ink",
                  )}
                >
                  <span className="u-numeral">{size}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Guest details. */}
        <div className="flex flex-1 flex-col gap-5 p-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field
              id={`${fieldId}-first`}
              label={dict.reservation.firstName}
              placeholder={dict.reservation.enterFirstName}
              value={firstName}
              onChange={setFirstName}
              className={inputClass}
              autoComplete="given-name"
            />
            <Field
              id={`${fieldId}-last`}
              label={dict.reservation.lastName}
              placeholder={dict.reservation.enterLastName}
              value={lastName}
              onChange={setLastName}
              className={inputClass}
              autoComplete="family-name"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field
              id={`${fieldId}-email`}
              type="email"
              label={dict.reservation.email}
              placeholder={dict.reservation.enterEmail}
              value={email}
              onChange={setEmail}
              className={inputClass}
              autoComplete="email"
              // Email addresses are Latin and read left-to-right in every
              // locale; letting them inherit RTL mangles the caret and the
              // position of the @ and the dots.
              dir="ltr"
            />
            <Field
              id={`${fieldId}-phone`}
              type="tel"
              inputMode="tel"
              label={dict.reservation.phone}
              placeholder={dict.reservation.enterPhone}
              value={phone}
              onChange={setPhone}
              className={inputClass}
              autoComplete="tel"
              // Same for phone numbers: a leading + and the digit groups only
              // read correctly left-to-right.
              dir="ltr"
            />
          </div>
        </div>
      </div>

      {/* ---- 2. SUMMARY ---------------------------------------------------- */}
      <div className="flex flex-col lg:col-span-4">
        <h3 className="u-bar u-bar-accent flex items-center gap-3 border-b-3 border-ink px-5 py-3.5 text-lg sm:text-xl">
          <span className="u-numeral font-mono text-sm font-normal">02</span>
          {dict.reservation.summaryBar}
        </h3>

        <div className="flex flex-1 flex-col p-5">
          <dl>
            <SummaryRow
              label={dict.locations.eyebrow}
              value={selectedBranch?.name[locale] ?? dict.reservation.empty}
            />
            <SummaryRow
              label={dict.reservation.selectDate}
              value={formattedDate ?? dict.reservation.empty}
              numeral
            />
            <SummaryRow label={dict.reservation.selectTime} value={time} numeral />
            <SummaryRow
              label={dict.reservation.guests}
              value={partySize === "6+" ? partySize : partySize.padStart(2, "0")}
              numeral
            />
          </dl>

          <div className="mt-auto pt-8">
            <p className="u-meta-sm mb-4 text-muted">{dict.reservation.policy}</p>

            <button
              type="submit"
              // Not disabled while incomplete: a dead button with no
              // explanation is worse than letting native validation point at
              // the field that needs filling in.
              disabled={state === "submitting"}
              className={cn(
                "u-block flex w-full items-center justify-center gap-3 border-3 border-ink",
                "bg-ink px-6 py-4 font-mono text-sm font-medium uppercase text-paper",
                "transition-[background-color,color,transform,box-shadow] duration-150",
                "hover:bg-accent focus-visible:bg-accent",
                "focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-accent",
                "active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
                "rtl:active:-translate-x-[3px]",
                "disabled:pointer-events-none disabled:opacity-40",
                "[&:lang(ar)]:font-[family-name:var(--font-arabic)] [&:lang(ar)]:normal-case",
              )}
            >
              {state === "submitting" ? dict.reservation.submitting : dict.reservation.confirm}
              <ArrowRight
                size={18}
                strokeWidth={2.5}
                aria-hidden="true"
                className={cn(isRtl && "-scale-x-100")}
              />
            </button>

            {/* Outcome. `aria-live` so the result is announced without moving
                focus away from the button. */}
            <p aria-live="polite" className="u-meta-sm mt-4 min-h-[1.5rem] text-accent">
              {notice}
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  placeholder,
  value,
  onChange,
  className,
  type = "text",
  autoComplete,
  inputMode,
  dir,
}: {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (next: string) => void;
  className: string;
  type?: string;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  /** Forces a direction on the value — for Latin-only fields under RTL. */
  dir?: "ltr" | "rtl";
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="u-meta text-accent">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
        autoComplete={autoComplete}
        inputMode={inputMode}
        dir={dir}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={className}
      />
    </div>
  );
}

function SummaryRow({
  label,
  value,
  numeral = false,
}: {
  label: string;
  value: string;
  numeral?: boolean;
}) {
  return (
    <div className="flex items-end justify-between gap-4 border-b-3 border-dotted border-ink py-3">
      <dt className="u-meta-sm text-muted">{label}</dt>
      <dd className={cn("u-headline text-lg text-ink", numeral && "u-numeral")}>{value}</dd>
    </div>
  );
}
