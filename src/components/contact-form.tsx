"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { portfolio } from "@/config/portfolio";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name"),
  email: z.string().trim().email("Enter a valid email"),
  subject: z.string().trim().min(3, "Add a subject"),
  message: z.string().trim().min(10, "Enter at least 10 characters"),
  website: z.string().optional(),
});
type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error" | "unconfigured" | "offline">("idle");
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function submit(values: FormValues) {
    setStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json().catch(() => null);
      if (response.ok) {
        setStatus("success");
        reset();
      } else {
        setStatus(data?.code === "UNCONFIGURED" ? "unconfigured" : "error");
      }
    } catch {
      setStatus("offline");
    }
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="contact-form" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label>Name<input {...register("name")} placeholder="Your name" /></label>
        <label>Email<input {...register("email")} type="email" placeholder="you@example.com" /></label>
      </div>
      <label>Subject<input {...register("subject")} placeholder="How can I help?" /></label>
      <label>Message<textarea {...register("message")} rows={5} placeholder="Tell me about your project or opportunity..." /></label>
      <input {...register("website")} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {(errors.name || errors.email || errors.subject || errors.message) && (
        <p className="form-error">{errors.name?.message || errors.email?.message || errors.subject?.message || errors.message?.message}</p>
      )}
      <button className="primary-button justify-center" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending..." : "Send message"} <Send size={16} />
      </button>
      {status === "success" && <p className="form-success" role="status">Message sent successfully.</p>}
      {status === "unconfigured" && <p className="form-error" role="alert">Email delivery is not configured yet. Please email <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a> directly.</p>}
      {status === "error" && <p className="form-error" role="alert">The email service could not deliver your message. Please try again or <a href={`mailto:${portfolio.email}`}>email me directly</a>.</p>}
      {status === "offline" && <p className="form-error" role="alert">Could not reach the email service. Check your connection or <a href={`mailto:${portfolio.email}`}>email me directly</a>.</p>}
    </form>
  );
}
