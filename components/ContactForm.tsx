"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

const field =
  "rounded-md border border-card-border bg-card px-3.5 py-2.5 text-foreground outline-none transition-colors focus-visible:border-accent";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("loading");

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      setStatus("error");
      setMessage("The form isn't set up yet. Please reach me on LinkedIn instead.");
      return;
    }
    const formData = new FormData(form);
    formData.append("access_key", accessKey);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setMessage(data.message);
      }
    } catch {
      setStatus("error");
      setMessage("Couldn't send your message. Check your connection and try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-md border border-card-border bg-card p-6">
        <p className="font-semibold">Thanks, got it.</p>
        <p className="mt-1 text-muted">I&apos;ll reply by email.</p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-4 text-sm underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm font-medium">
            Name
          </label>
          <input id="name" type="text" name="name" required autoComplete="name" className={field} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input id="email" type="email" name="email" required autoComplete="email" className={field} />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-medium">
          Message
        </label>
        <textarea id="message" name="message" required rows={5} className={field} />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90 disabled:opacity-70"
      >
        {status === "loading" && <Loader2 className="animate-spin" size={16} />}
        Send message
      </button>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-400">
          {message || "Something went wrong. Please try again."}
        </p>
      )}
    </form>
  );
}
