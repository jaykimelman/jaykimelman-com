"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface FormState {
  status: "idle" | "loading" | "success" | "error";
  message: string;
}

export function ContactForm() {
  const [formState, setFormState] = useState<FormState>({
    status: "idle",
    message: "",
  });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormState({ status: "loading", message: "" });

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setFormState({
        status: "success",
        message: "Thanks for reaching out. I'll get back to you soon.",
      });
      form.reset();
    } catch {
      setFormState({
        status: "error",
        message: "Something went wrong. Please try again.",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-lg">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          name="name"
          type="text"
          required
          placeholder="Your name"
          className="bg-brand-surface border-brand-border text-brand-text-primary placeholder:text-brand-text-muted/50"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="bg-brand-surface border-brand-border text-brand-text-primary placeholder:text-brand-text-muted/50"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="What's on your mind?"
          className="flex w-full rounded-md border border-brand-border bg-brand-surface px-3 py-2 text-base text-brand-text-primary placeholder:text-brand-text-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>

      <Button
        type="submit"
        disabled={formState.status === "loading"}
        className="w-full sm:w-auto bg-brand-accent hover:bg-brand-accent-hover text-brand-text-primary"
      >
        {formState.status === "loading" ? "Sending..." : "Send Message"}
      </Button>

      {formState.message && (
        <p
          className={`text-sm ${
            formState.status === "success"
              ? "text-green-500"
              : "text-red-500"
          }`}
        >
          {formState.message}
        </p>
      )}
    </form>
  );
}
