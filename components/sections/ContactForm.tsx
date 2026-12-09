"use client";

import { useRef, useState } from "react";
import { AlertCircle, Check } from "lucide-react";
import { contact, goals, site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

/**
 * There is no backend on this project, so the enquiry is composed into a
 * pre-filled WhatsApp message and opened on wa.me — the legacy behaviour, and
 * where the business actually replies.
 *
 * Validation is real rather than browser-default: `noValidate` turns off the
 * native bubbles, each field reports its own message through
 * aria-describedby + aria-invalid, and focus moves to the first field that
 * failed. The previous version relied on the `required` attribute alone,
 * which on a dark form gave no visible indication of what was wrong.
 */
type Field = "name" | "phone" | "goal";
type Errors = Partial<Record<Field, string>>;

const fieldBase =
  "w-full border-b bg-transparent py-3 text-paper transition-colors duration-300 " +
  "placeholder:text-dim focus:outline-none";

/**
 * Module scope, not inside ContactForm. A component declared during render is
 * a new type on every pass, so React unmounts and remounts it — here that
 * would tear down and rebuild the error node on every keystroke.
 */
function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      className="mt-2 flex items-center gap-1.5 text-[0.8125rem] text-pink"
    >
      <AlertCircle aria-hidden className="size-3.5 shrink-0" />
      {message}
    </p>
  );
}

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  function validate(data: FormData): Errors {
    const next: Errors = {};
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const goal = String(data.get("goal") ?? "").trim();

    if (name.length < 2) next.name = "Please tell us your name.";
    // Deliberately permissive: Indian mobiles, landlines and +country
    // prefixes all have to pass. We only reject what cannot be a number.
    if (phone.replace(/[^0-9]/g, "").length < 8)
      next.phone = "Please enter a phone number we can reach you on.";
    if (!goal) next.goal = "Let us know what you're looking for.";
    return next;
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);

    const firstBad = (["name", "phone", "goal"] as const).find((f) => found[f]);
    if (firstBad) {
      form.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }

    const message = [
      `Hi ${site.name}, I'd like to book a consultation.`,
      "",
      `Name: ${String(data.get("name")).trim()}`,
      `Phone: ${String(data.get("phone")).trim()}`,
      `Goal: ${String(data.get("goal")).trim()}`,
      String(data.get("notes") ?? "").trim()
        ? `Notes: ${String(data.get("notes")).trim()}`
        : null,
    ]
      .filter((line) => line !== null)
      .join("\n");

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const cls = (f: Field) =>
    cn(
      fieldBase,
      errors[f]
        ? "border-pink focus:border-pink"
        : "border-[color:var(--color-rule)] focus:border-pink",
    );

  const describedBy = (f: Field) => (errors[f] ? `${f}-error` : undefined);

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label block text-dim">
            Your name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Full name"
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            className={cls("name")}
          />
          <FieldError id="name-error" message={errors.name} />
        </div>
        <div>
          <label htmlFor="phone" className="label block text-dim">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91"
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone")}
            className={cls("phone")}
          />
          <FieldError id="phone-error" message={errors.phone} />
        </div>
      </div>

      <div>
        <label htmlFor="goal" className="label block text-dim">
          What brings you in?
        </label>
        <select
          id="goal"
          name="goal"
          defaultValue=""
          aria-invalid={!!errors.goal}
          aria-describedby={describedBy("goal")}
          className={cls("goal")}
        >
          <option value="" disabled>
            Select one
          </option>
          {goals.map((goal) => (
            <option key={goal} value={goal}>
              {goal}
            </option>
          ))}
        </select>
        <FieldError id="goal-error" message={errors.goal} />
      </div>

      <div>
        <label htmlFor="notes" className="label block text-dim">
          Anything we should know{" "}
          <span className="font-normal normal-case">(optional)</span>
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder="Medical conditions, preferred timings, current routine…"
          className={cn(fieldBase, "resize-y border-[color:var(--color-rule)] focus:border-pink")}
        />
      </div>

      <div className="pt-1">
        <Button size="lg" arrow className="w-full sm:w-auto">
          Send on WhatsApp
        </Button>

        <p
          className={cn(
            "mt-4 flex items-start gap-2 text-[0.8125rem]",
            sent ? "text-paper" : "text-dim",
          )}
          aria-live="polite"
          role="status"
        >
          {sent ? (
            <>
              <Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-pink" />
              WhatsApp should have opened in a new tab with your details ready
              to send. If it did not, call {contact.phoneDisplay}.
            </>
          ) : (
            <>
              This opens WhatsApp with your details filled in. Prefer to talk?
              Call {contact.phoneDisplay}.
            </>
          )}
        </p>
      </div>
    </form>
  );
}
