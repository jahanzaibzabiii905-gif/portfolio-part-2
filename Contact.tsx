"use client";

import { useState, type FormEvent } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { Send, CheckCircle2, XCircle } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement)
        .value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="contact"
          title="Let's build something"
          description="Have a role, project, or question in mind? Send a message — I read every one."
        />

        <form
          onSubmit={handleSubmit}
          className="stack-panel max-w-xl space-y-5 p-6 sm:p-8"
        >
          <div>
            <label htmlFor="name" className="mb-2 block text-sm text-mist">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="w-full rounded-lg border border-white/10 bg-surface-2 px-4 py-2.5 text-sm text-mist outline-none transition-colors focus:border-teal/60"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm text-mist">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full rounded-lg border border-white/10 bg-surface-2 px-4 py-2.5 text-sm text-mist outline-none transition-colors focus:border-teal/60"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm text-mist">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="w-full resize-none rounded-lg border border-white/10 bg-surface-2 px-4 py-2.5 text-sm text-mist outline-none transition-colors focus:border-teal/60"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex items-center gap-2 rounded-full bg-stack-gradient px-6 py-3 font-body text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(0,217,192,0.35)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "loading" ? "Sending..." : "Send message"}
            <Send className="h-4 w-4" />
          </button>

          {status === "success" && (
            <p className="flex items-center gap-2 text-sm text-teal" role="status">
              <CheckCircle2 className="h-4 w-4" /> Message sent — I&apos;ll reply
              soon.
            </p>
          )}
          {status === "error" && (
            <p className="flex items-center gap-2 text-sm text-coral" role="alert">
              <XCircle className="h-4 w-4" /> Something went wrong. Email me
              directly instead.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
