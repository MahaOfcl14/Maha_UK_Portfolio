"use client";
import { Send } from "lucide-react";
import { useState } from "react";
import { site } from "@/data/content";

const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const next: Errors = {};
    if (!get("name")) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email"))) next.email = "Enter a valid email address, like name@company.com.";
    if (get("message").length < 10) next.message = "Write a message of at least 10 characters.";
    setErrors(next); setStatus("");
    const first = Object.keys(next)[0];
    if (first) { (form.elements.namedItem(first) as HTMLElement | null)?.focus(); return; }

    if (!endpoint) {
      const body = `${get("message")}\n\n${get("name")}\n${get("email")}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Portfolio message from ${get("name")}`)}&body=${encodeURIComponent(body)}`;
      setStatus(`Your email app should open with the message ready to send. If it doesn't, write to ${site.email}.`);
      return;
    }
    setBusy(true);
    try {
      const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset(); setStatus("Message sent.");
    } catch {
      setStatus(`The message couldn't be sent. Please email ${site.email} directly.`);
    } finally { setBusy(false); }
  }

  const field = "mt-2 w-full rounded-xl border border-line bg-ink/80 px-4 py-3 text-base outline-none transition-colors focus:border-cyan/70";
  const fields = [["name", "Name", "text", "name"], ["email", "Email", "email", "email"]] as const;
  return (
    <form noValidate onSubmit={submit} className="glass space-y-5 rounded-3xl p-6 sm:p-8">
      {fields.map(([id, label, type, ac]) => (
        <div key={id}>
          <label htmlFor={id} className="text-sm">{label}</label>
          <input id={id} name={id} type={type} autoComplete={ac} className={field} aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `${id}-err` : undefined} />
          {errors[id] && <p id={`${id}-err`} className="mt-1.5 text-sm text-red-300">{errors[id]}</p>}
        </div>
      ))}
      <div>
        <label htmlFor="message" className="text-sm">Message</label>
        <textarea id="message" name="message" rows={5} className={field} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />
        {errors.message && <p id="message-err" className="mt-1.5 text-sm text-red-300">{errors.message}</p>}
      </div>
      <button className="btn btn-primary w-full" disabled={busy}>{busy ? "Sending" : "Send message"}<Send className="size-4" /></button>
      <p role="status" className="text-sm text-fog empty:hidden">{status}</p>
    </form>
  );
}
