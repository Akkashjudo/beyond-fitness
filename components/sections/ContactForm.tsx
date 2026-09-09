"use client";

import { useState } from "react";
import { contact, goals, whatsappLink } from "@/lib/site";
import { Button } from "@/components/ui/Button";

const field =
  "w-full border-b border-[color:var(--color-rule)] bg-transparent py-3 text-ink " +
  "placeholder:text-faint focus:border-crimson focus:outline-none " +
  "transition-colors duration-300";

const label = "eyebrow block text-faint";

/**
 * There is no backend on this project, so the enquiry is composed into a
 * pre-filled WhatsApp message — the same behaviour the legacy site had, which
 * is also where this business actually answers people.
 *
 * The form is a real <form>: labels are bound, `required` does the validating,
 * and submission is intercepted rather than replaced, so keyboard and
 * autofill both behave normally.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const goal = String(data.get("goal") ?? "").trim();
    const notes = String(data.get("notes") ?? "").trim();

    const message = [
      "Hi Beyond Fitness, I'd like to book a consultation.",
      "",
      `Name: ${name || "—"}`,
      `Phone: ${phone || "—"}`,
      `Goal: ${goal || "—"}`,
      notes ? `Notes: ${notes}` : null,
    ]
      .filter((line) => line !== null)
      .join("\n");

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Your name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Full name"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="phone" className={label}>
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91"
            className={field}
          />
        </div>
      </div>

      <div>
        <label htmlFor="goal" className={label}>
          What brings you in?
        </label>
        <select id="goal" name="goal" required defaultValue="" className={field}>
          <option value="" disabled>
            Select one
          </option>
          {goals.map((goal) => (
            <option key={goal} value={goal}>
              {goal}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="notes" className={label}>
          Anything we should know <span className="normal-case">(optional)</span>
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder="Medical conditions, preferred timings, current routine…"
          className={`${field} resize-y`}
        />
      </div>

      <div className="pt-1">
        <Button size="lg" arrow className="w-full sm:w-auto">
          Send on WhatsApp
        </Button>
        <p
          className="mt-4 text-[0.8125rem] text-mute"
          aria-live="polite"
          role="status"
        >
          {sent
            ? "WhatsApp should have opened in a new tab with your details ready to send."
            : `This opens WhatsApp with your details filled in. Prefer to talk? Call ${contact.phoneDisplay}.`}
        </p>
      </div>
    </form>
  );
}
