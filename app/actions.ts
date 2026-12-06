"use server";

import { z } from "zod";
import { Resend } from "resend";
import { site } from "@/lib/site";

const packageValues = site.contact.packageOptions.map((option) => option.value);

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.email("Please enter a valid email."),
  package: z.enum(packageValues as [string, ...string[]], {
    error: "Please choose a package.",
  }),
  goal: z
    .string()
    .trim()
    .max(2000, "Keep your goal under 2000 characters.")
    .optional()
    .or(z.literal("")),
  website: z.string().optional(),
});

export type ContactFieldErrors = Partial<
  Record<"name" | "email" | "package" | "goal" | "form", string>
>;

export type ContactFormState = {
  ok: boolean;
  message?: string;
  fieldErrors?: ContactFieldErrors;
};

export async function submitContact(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    package: String(formData.get("package") ?? ""),
    goal: String(formData.get("goal") ?? ""),
    website: String(formData.get("website") ?? ""),
  };

  if (raw.website) {
    return { ok: true, message: "Thanks — your application was sent." };
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: ContactFieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (
        key === "name" ||
        key === "email" ||
        key === "package" ||
        key === "goal"
      ) {
        fieldErrors[key] ??= issue.message;
      }
    }
    return { ok: false, fieldErrors };
  }

  const payload = {
    name: parsed.data.name,
    email: parsed.data.email,
    package: parsed.data.package,
    goal: parsed.data.goal || "(not provided)",
  };

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (apiKey && toEmail) {
    try {
      const resend = new Resend(apiKey);
      const packageLabel =
        site.contact.packageOptions.find(
          (option) => option.value === payload.package,
        )?.label ?? payload.package;

      await resend.emails.send({
        from: "LABS Coaching <onboarding@resend.dev>",
        to: toEmail,
        replyTo: payload.email,
        subject: `New coaching application — ${payload.name}`,
        text: [
          `Name: ${payload.name}`,
          `Email: ${payload.email}`,
          `Package: ${packageLabel}`,
          `Goal: ${payload.goal}`,
        ].join("\n"),
      });
    } catch (error) {
      console.error("Contact form email failed", error);
      return {
        ok: false,
        fieldErrors: {
          form: "Something went wrong sending your application. Please try again or message us directly.",
        },
      };
    }
  } else {
    console.info("[contact form]", payload);
  }

  return {
    ok: true,
    message:
      "Thanks — your application was sent. We'll get back to you soon.",
  };
}
