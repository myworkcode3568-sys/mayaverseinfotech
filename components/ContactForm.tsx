"use client";

import { useRef, useState } from "react";
import { CheckCircle2, Mail, Phone } from "lucide-react";
import { site } from "@/lib/site";
import FoldSend from "@/components/FoldSend";

const services = [
  "E-Commerce Growth & Marketplace Management",
  "Website Development",
  "Performance Marketing",
  "Creative & Brand Design",
  "Multiple services",
  "Other",
];

const budgets = [
  "Under INR 50,000",
  "INR 50,000 - 1,00,000",
  "INR 1,00,000 - 3,00,000",
  "INR 3,00,000+",
  "Not sure yet",
];

type FormState = {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  website: string;
  service: string;
  budget: string;
  details: string;
  companyWebsite: string; // honeypot
};

const initial: FormState = {
  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  website: "",
  service: "",
  budget: "",
  details: "",
  companyWebsite: "",
};

function validate(v: FormState) {
  const e: Partial<Record<keyof FormState, string>> = {};
  if (v.fullName.trim().length < 2) e.fullName = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Please enter a valid email address.";
  if (v.phone.trim().length < 8) e.phone = "Please enter a valid phone number.";
  if (!v.service) e.service = "Please select a service.";
  if (v.details.trim().length < 15) e.details = "Please add a few details about your project (at least 15 characters).";
  return e;
}

export default function ContactForm() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");

  function set<K extends keyof FormState>(key: K, val: string) {
    setValues((p) => ({ ...p, [key]: val }));
    setErrors((p) => { const n = { ...p }; delete n[key]; return n; });
  }

  const inFlight = useRef(false);

  // Validates and sends the enquiry. Throws on validation/server/network
  // failure so FoldSend shows its retry state; resolving means "sent",
  // and the success panel appears via FoldSend's onSuccess (after flight).
  async function submitEnquiry(): Promise<void> {
    if (inFlight.current) throw new Error("already sending");
    setServerMsg("");
    const next = validate(values);
    setErrors(next);
    if (Object.keys(next).length > 0) throw new Error("Please fix the highlighted fields.");
    inFlight.current = true;
    setStatus("submitting");
    try {
      let res: Response;
      try {
        res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
      } catch {
        setStatus("error");
        setServerMsg("Network error. Please check your connection and try again.");
        throw new Error("Network error. Please check your connection and try again.");
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const msg = data?.error || "Something went wrong. Please try again or email us directly.";
        setStatus("error");
        setServerMsg(msg);
        throw new Error(msg);
      }
    } finally {
      inFlight.current = false;
    }
  }

  function handleSuccess() {
    setStatus("success");
    setValues(initial);
    setErrors({});
  }

  // Enter-key submission path (FoldSend click path uses onSend/onSuccess).
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await submitEnquiry();
      handleSuccess();
    } catch {
      /* FoldSend retry state + field/server errors already shown */
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-[1.5rem] border border-[var(--accent-text)]/20 bg-[var(--accent-text)]/[0.05] p-8 sm:p-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-text)]/12 text-[var(--accent-text)]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-6 font-[family-name:var(--font-sora)] text-2xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">Message received.</h3>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--muted-foreground)]">
          Thank you for reaching out to MayaVerse Infotech. We&apos;ve received your enquiry and will get back to you within 24 business hours.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <button type="button" onClick={() => { setStatus("idle"); setServerMsg(""); }} className="btn-secondary">
            Send another message
          </button>
          <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 px-1 py-3 text-sm font-medium text-[var(--foreground-2)] hover:text-[var(--foreground)]">
            <Mail className="h-4 w-4" /> Email us directly
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      {/* honeypot */}
      <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Company website</label>
        <input id="companyWebsite" name="companyWebsite" tabIndex={-1} autoComplete="off" value={values.companyWebsite} onChange={(e) => set("companyWebsite", e.target.value)} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="fullName" required value={values.fullName} onChange={(v) => set("fullName", v)} error={errors.fullName} placeholder="Your name" autoComplete="name" />
        <Field label="Business name" name="businessName" value={values.businessName} onChange={(v) => set("businessName", v)} error={errors.businessName} placeholder="Your company or brand" autoComplete="organization" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" name="email" type="email" required value={values.email} onChange={(v) => set("email", v)} error={errors.email} placeholder="you@company.com" autoComplete="email" />
        <Field label="Phone number" name="phone" type="tel" required value={values.phone} onChange={(v) => set("phone", v)} error={errors.phone} placeholder="+91 00000 00000" autoComplete="tel" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Website or marketplace URL" name="website" type="url" value={values.website} onChange={(v) => set("website", v)} error={errors.website} placeholder="https://" autoComplete="url" />
        <SelectField label="Required service" name="service" required value={values.service} onChange={(v) => set("service", v)} error={errors.service} options={services} placeholder="Select a service" />
      </div>
      <SelectField label="Project budget" name="budget" value={values.budget} onChange={(v) => set("budget", v)} error={errors.budget} options={budgets} placeholder="Select a range (optional)" />
      <div>
        <label htmlFor="details" className="mb-2 block text-sm font-medium text-[var(--foreground)]">
          Project details <span className="text-[var(--accent-text)]">*</span>
        </label>
        <textarea
          id="details"
          name="details"
          required
          rows={5}
          value={values.details}
          onChange={(e) => set("details", e.target.value)}
          placeholder="Tell us about your business, goals, and what you need help with..."
          className={`field ${errors.details ? "field-error" : ""}`}
          aria-invalid={!!errors.details}
          aria-describedby={errors.details ? "details-error" : undefined}
        />
        {errors.details && <p id="details-error" className="mt-2 text-xs text-red-600 dark:text-red-400">{errors.details}</p>}
      </div>

      {status === "error" && serverMsg && (
        <div className="rounded-xl border border-red-400/30 bg-red-400/[0.08] px-4 py-3 text-sm text-red-700 dark:text-red-300" role="alert">
          {serverMsg}{" "}
          <a href={`mailto:${site.email}`} className="underline underline-offset-2">Email us directly</a>.
        </div>
      )}

      <div className="flex flex-col gap-5 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
          By submitting, you agree to be contacted about your enquiry. No spam.
        </p>
        <FoldSend
          onSend={submitEnquiry}
          onSuccess={handleSuccess}
          label="Send enquiry"
          pendingLabel="Sending"
          successLabel="Sent"
          retryLabel="Try again"
          background="var(--foreground)"
          color="var(--background)"
          successColor="#22C55E"
          errorColor="#f87171"
          width={190}
          height={52}
          radius={26}
        />
      </div>

      <div className="flex flex-wrap gap-x-5 gap-y-2 pt-5 text-xs text-[var(--muted-foreground)]">
        <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 transition hover:text-[var(--foreground)]"><Mail className="h-3.5 w-3.5 text-[var(--accent-text)]" />{site.email}</a>
        <a href={site.phoneHref} className="inline-flex items-center gap-2 transition hover:text-[var(--foreground)]"><Phone className="h-3.5 w-3.5 text-[var(--accent-text)]" />{site.phone}</a>
      </div>
    </form>
  );
}

function Field({ label, name, value, onChange, error, placeholder, type = "text", required, autoComplete }: { label: string; name: string; value: string; onChange: (v: string) => void; error?: string; placeholder?: string; type?: string; required?: boolean; autoComplete?: string; }) {
  const id = name;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-[var(--foreground)]">
        {label} {required && <span className="text-[var(--accent-text)]">*</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`field ${error ? "field-error" : ""}`}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && <p id={`${id}-error`} className="mt-2 text-xs text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
}

function SelectField({ label, name, value, onChange, error, options, placeholder, required }: { label: string; name: string; value: string; onChange: (v: string) => void; error?: string; options: string[]; placeholder: string; required?: boolean; }) {
  const id = name;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-[var(--foreground)]">
        {label} {required && <span className="text-[var(--accent-text)]">*</span>}
      </label>
      <select
        id={id}
        name={name}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`field ${error ? "field-error" : ""}`}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      {error && <p id={`${id}-error`} className="mt-2 text-xs text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
}
