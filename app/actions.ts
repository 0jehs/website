"use server";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<"email" | "subject" | "message", string>>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: real users never fill this hidden field.
  if (String(formData.get("company") ?? "").trim() !== "") {
    return { status: "success", message: "Thanks — we'll be in touch." };
  }

  const email = String(formData.get("email") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const errors: ContactState["errors"] = {};
  if (!EMAIL_RE.test(email) || email.length > 254)
    errors.email = "Enter a valid email.";
  if (!subject || subject.length > 200)
    errors.subject = "Add a subject (up to 200 characters).";
  if (!message || message.length > 5000)
    errors.message = "Add a message (up to 5,000 characters).";

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please fix the fields above.", errors };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[contact] Email not configured. Message:", {
        email,
        subject,
        message,
      });
      return { status: "success", message: "Thanks — we'll be in touch." };
    }
    console.error("[contact] RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL missing");
    return {
      status: "error",
      message: "Messaging is unavailable right now. Please try again later.",
    };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[ojehs.com] ${subject}`,
        text: `From: ${email}\n\n${message}`,
      }),
    });

    if (!res.ok) {
      console.error("[contact] Resend error", res.status, await res.text());
      return {
        status: "error",
        message: "Something went wrong sending your message. Please try again.",
      };
    }
  } catch (err) {
    console.error("[contact] Send failed", err);
    return {
      status: "error",
      message: "Something went wrong sending your message. Please try again.",
    };
  }

  return { status: "success", message: "Thanks — we'll be in touch." };
}
