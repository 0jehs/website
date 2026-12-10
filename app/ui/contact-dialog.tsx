"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendMessage, type ContactState } from "@/app/actions";

const initialState: ContactState = { status: "idle", message: "" };

const fieldClass =
  "w-full border-0 border-b border-foreground/15 bg-transparent px-0 py-2 text-base text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-relay";

export function ContactDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, pending] = useActionState(sendMessage, initialState);

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state]);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="btn btn-secondary"
      >
        Reach out
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="contact-title"
        onClick={(e) => {
          // Close when clicking the backdrop.
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="contact m-auto w-[min(32rem,calc(100vw-2rem))] bg-background p-0 text-foreground"
      >
        <div className="p-8 sm:p-10">
          <div className="mb-8 flex items-start justify-between gap-4">
            <h2
              id="contact-title"
              className="text-2xl font-semibold tracking-tight"
            >
              Reach out
            </h2>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="cursor-pointer text-sm text-muted transition-colors hover:text-foreground"
            >
              Close
            </button>
          </div>

          {state.status === "success" ? (
            <div className="space-y-6">
              <p className="text-lg" aria-live="polite">
                {state.message}
              </p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="btn btn-secondary"
              >
                Done <span className="arrow">→</span>
              </button>
            </div>
          ) : (
            <form ref={formRef} action={formAction} className="space-y-6" noValidate>
              {/* Honeypot */}
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
              />

              <Field label="Email" error={state.errors?.email} htmlFor="email">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={fieldClass}
                />
              </Field>

              <Field label="Subject" error={state.errors?.subject} htmlFor="subject">
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={200}
                  placeholder="What's this about?"
                  className={fieldClass}
                />
              </Field>

              <Field label="Message" error={state.errors?.message} htmlFor="message">
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  maxLength={5000}
                  placeholder="Tell us a bit more."
                  className={`${fieldClass} resize-none`}
                />
              </Field>

              <div className="flex items-center justify-between gap-4 pt-2">
                <p
                  aria-live="polite"
                  className="text-sm text-relay"
                >
                  {state.status === "error" ? state.message : ""}
                </p>
                <button
                  type="submit"
                  disabled={pending}
                  className="btn btn-primary shrink-0"
                >
                  {pending ? "Sending…" : (
                    <>
                      Send <span className="arrow">→</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="block font-mono text-xs uppercase tracking-[0.14em] text-muted"
      >
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-sm text-relay">{error}</p>}
    </div>
  );
}
