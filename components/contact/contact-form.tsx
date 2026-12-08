"use client";

import { useActionState, useState, type FormEvent } from "react";
import { CornerDownLeft } from "lucide-react";
import { sendMessage } from "@/app/actions/contact";
import {
  initialContactState,
  validateContact,
  type ContactErrors,
  type ContactField,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

const labelClass =
  "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground";
const fieldClass =
  "w-full border-0 border-b border-foreground/20 bg-transparent py-2.5 font-mono text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent";

interface FieldProps {
  name: ContactField;
  label: string;
  placeholder: string;
  error?: string;
  defaultValue?: string;
  className?: string;
  type?: "text" | "email";
  autoComplete?: string;
  multiline?: boolean;
}

function Field({
  name,
  label,
  placeholder,
  error,
  defaultValue,
  className,
  type = "text",
  autoComplete,
  multiline,
}: FieldProps) {
  const errorId = `${name}-error`;
  const shared = {
    id: name,
    name,
    placeholder,
    required: true,
    defaultValue,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
    className: cn(fieldClass, multiline && "min-h-32 resize-y"),
  };

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <label htmlFor={name} className={labelClass}>
        /{label}
      </label>
      {multiline ? (
        <textarea {...shared} rows={5} maxLength={2000} />
      ) : (
        <input
          {...shared}
          type={type}
          autoComplete={autoComplete}
          maxLength={name === "email" ? 254 : 80}
        />
      )}
      {error && (
        <p id={errorId} className="text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    sendMessage,
    initialContactState
  );
  const [clientErrors, setClientErrors] = useState<ContactErrors | null>(null);

  const errors: ContactErrors = clientErrors ?? state.errors ?? {};
  // React clears uncontrolled fields after an action, so restore them on error
  const kept = state.status === "error" ? state.values : undefined;
  const firstName = state.values?.name.split(" ")[0] ?? "you";

  // Same validation as the server, so mistakes show up instantly
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    const result = validateContact(new FormData(e.currentTarget));
    if (!result.ok) {
      e.preventDefault();
      setClientErrors(result.errors);
    } else {
      setClientErrors(null);
    }
  };

  return (
    <div className="border border-foreground/15 bg-foreground/[0.03]">
      <div className="flex items-center justify-between border-b border-foreground/15 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        <span>Chat · Kathmandu</span>
        <span className="flex items-center gap-2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75 motion-safe:animate-ping" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          Online
        </span>
      </div>

      <div
        role="log"
        aria-live="polite"
        className="flex min-h-28 flex-col gap-2 border-b border-foreground/15 px-5 py-5 font-mono text-sm leading-relaxed"
      >
        <p>
          <span className="text-accent">&lt;aayush&gt;</span> Thanks for
          stopping by. Leave a message and I&apos;ll reply by email.
        </p>
        {state.status === "success" && state.values && (
          <>
            <p className="break-words">
              <span className="text-muted-foreground">
                &lt;{firstName}&gt;
              </span>{" "}
              {state.values.message.length > 140
                ? `${state.values.message.slice(0, 140)}…`
                : state.values.message}
            </p>
            <p>
              <span className="text-accent">&lt;aayush&gt;</span> Got it.
              I&apos;ll reply to {state.values.email} soon.
            </p>
          </>
        )}
        {state.status === "error" && state.message && (
          <p role="alert" className="text-red-500">
            ! {state.message}
          </p>
        )}
      </div>

      <form
        action={formAction}
        onSubmit={handleSubmit}
        noValidate
        className="grid gap-x-8 gap-y-6 p-5 sm:grid-cols-2"
      >
        <Field
          name="name"
          label="name"
          placeholder="What should I call you?"
          autoComplete="name"
          error={errors.name}
          defaultValue={kept?.name}
        />
        <Field
          name="email"
          label="email"
          type="email"
          placeholder="Where do I reply?"
          autoComplete="email"
          error={errors.email}
          defaultValue={kept?.email}
        />
        <Field
          name="message"
          label="message"
          placeholder="A project, a role, a question…"
          multiline
          className="sm:col-span-2"
          error={errors.message}
          defaultValue={kept?.message}
        />

        {/* Honeypot: hidden from people, bots fill it in */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="company">Company</label>
          <input
            id="company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Validated on client and server.
          </p>
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center gap-3 bg-accent px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-black transition-[transform,opacity] hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-wait disabled:opacity-60"
          >
            {isPending ? "Sending…" : "Send"}
            <CornerDownLeft className="h-3.5 w-3.5" aria-hidden />
          </button>
        </div>
      </form>
    </div>
  );
}
