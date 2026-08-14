"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Building2,
  Printer,
  FileDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";
import { profile, academicProfiles } from "@/data/profile";
import { cn } from "@/lib/utils";

const inquiryTypes = [
  { value: "research-collaboration", label: "Research Collaboration" },
  { value: "phd-ms-supervision", label: "PhD / M.Sc. Supervision" },
  { value: "industry-collaboration", label: "Industry Collaboration" },
  { value: "academic-invitation", label: "Academic Invitation" },
  { value: "general-inquiry", label: "General Inquiry" },
];

type FormState = {
  name: string;
  email: string;
  institution: string;
  inquiryType: string;
  message: string;
};

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    institution: "",
    inquiryType: "",
    message: "",
  });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim()) {
      next.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email address";
    }
    if (!form.inquiryType) next.inquiryType = "Select an inquiry type";
    if (!form.message.trim()) {
      next.message = "Message is required";
    } else if (form.message.trim().length < 20) {
      next.message = "Message should be at least 20 characters";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");

    // Simulate API call — backend endpoint can be wired in later.
    // Architecture: POST to /api/contact with the form payload.
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setStatus("success");
      setForm({
        name: "",
        email: "",
        institution: "",
        inquiryType: "",
        message: "",
      });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      className="relative border-t border-line bg-surface/30 py-20 sm:py-28"
      aria-labelledby="contact-heading"
    >
      <div className="container-editorial">
        <SectionHeader
          eyebrow="Contact & Collaboration"
          title="Open to research collaboration, supervision, and academic exchange."
          description="Use the inquiry types below to direct your message appropriately. Verified institutional contact details and academic profile links are provided alongside the form."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* LEFT — Contact info + profiles */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="overflow-hidden rounded-2xl border border-line bg-background">
                <div className="border-b border-line bg-surface/40 px-6 py-5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-scientific">
                    Institutional Contact
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-foreground">
                    {profile.honorific} {profile.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {profile.title}
                  </p>
                </div>
                <div className="px-6 py-5">
                  <ul className="space-y-4">
                    <ContactItem
                      icon={Building2}
                      label="Department"
                      value={profile.department}
                      sub={`${profile.college}, ${profile.university}`}
                    />
                    <ContactItem
                      icon={MapPin}
                      label="Address"
                      value={`${profile.city}, ${profile.country}`}
                      sub={profile.addressLine}
                    />
                    <ContactItem
                      icon={Phone}
                      label="Phone"
                      value={profile.phone}
                      sub={`Fax: ${profile.fax}`}
                    />
                    <ContactItem
                      icon={Mail}
                      label="Email"
                      value={
                        <a
                          href={`mailto:${profile.email}`}
                          className="text-scientific hover:underline"
                        >
                          {profile.email}
                        </a>
                      }
                    />
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* Academic profiles */}
            <Reveal delay={0.15}>
              <div className="mt-6 rounded-2xl border border-line bg-background p-6">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Academic Profile Network
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {academicProfiles.map((p) => (
                    <a
                      key={p.platform}
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2 rounded-lg border border-line bg-surface/40 px-3 py-2 text-[12px] font-medium text-foreground transition-all hover:border-scientific/40 hover:bg-scientific-muted"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-scientific" />
                      <span className="truncate">{p.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* RIGHT — Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <form
                onSubmit={onSubmit}
                className="rounded-2xl border border-line bg-background p-6 sm:p-8"
                noValidate
              >
                <h3 className="text-base font-semibold text-foreground">
                  Send an inquiry
                </h3>
                <p className="mt-1 text-[13px] text-muted-foreground">
                  Fields marked with{" "}
                  <span className="text-scientific">*</span> are required.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field
                    label="Name"
                    required
                    error={errors.name}
                  >
                    <Input
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Your full name"
                      className={cn(
                        "h-10",
                        errors.name && "border-destructive",
                      )}
                      aria-invalid={!!errors.name}
                    />
                  </Field>
                  <Field label="Email" required error={errors.email}>
                    <Input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="you@institution.edu"
                      className={cn(
                        "h-10",
                        errors.email && "border-destructive",
                      )}
                      aria-invalid={!!errors.email}
                    />
                  </Field>
                  <Field label="Institution">
                    <Input
                      type="text"
                      value={form.institution}
                      onChange={(e) =>
                        setForm({ ...form, institution: e.target.value })
                      }
                      placeholder="University / Organisation"
                      className="h-10"
                    />
                  </Field>
                  <Field label="Inquiry type" required error={errors.inquiryType}>
                    <Select
                      value={form.inquiryType}
                      onValueChange={(v) =>
                        setForm({ ...form, inquiryType: v })
                      }
                    >
                      <SelectTrigger
                        className={cn(
                          "h-10",
                          errors.inquiryType && "border-destructive",
                        )}
                      >
                        <SelectValue placeholder="Select inquiry type" />
                      </SelectTrigger>
                      <SelectContent>
                        {inquiryTypes.map((t) => (
                          <SelectItem key={t.value} value={t.value}>
                            {t.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                </div>

                <div className="mt-4">
                  <Field label="Message" required error={errors.message}>
                    <Textarea
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Briefly describe your collaboration interest, supervision enquiry, or message…"
                      rows={6}
                      className={cn(
                        "resize-none",
                        errors.message && "border-destructive",
                      )}
                      aria-invalid={!!errors.message}
                    />
                  </Field>
                </div>

                {/* Status messages */}
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 flex items-start gap-3 rounded-lg border border-scientific/30 bg-scientific-muted px-4 py-3"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-scientific" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Message received
                      </p>
                      <p className="mt-0.5 text-[12px] text-muted-foreground">
                        Thank you. The professor will respond to your inquiry at
                        the earliest opportunity.
                      </p>
                    </div>
                  </motion.div>
                )}

                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Submission failed
                      </p>
                      <p className="mt-0.5 text-[12px] text-muted-foreground">
                        An error occurred. Please try again or email the professor
                        directly at{" "}
                        <a
                          href={`mailto:${profile.email}`}
                          className="text-scientific hover:underline"
                        >
                          {profile.email}
                        </a>
                        .
                      </p>
                    </div>
                  </motion.div>
                )}

                <div className="mt-6 flex items-center justify-between gap-4">
                  <p className="text-[11px] text-muted-foreground">
                    By submitting, you agree to be contacted at the provided email
                    address.
                  </p>
                  <Button
                    type="submit"
                    disabled={status === "submitting"}
                    className="h-10 shrink-0 rounded-full px-6"
                  >
                    {status === "submitting" ? (
                      <>
                        <span className="h-3 w-3 animate-spin rounded-full border-2 border-background/30 border-t-background" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send Inquiry
                        <Send className="ml-1.5 h-3.5 w-3.5" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: React.ReactNode;
  sub?: string;
}) {
  return (
    <li className="flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface/40">
        <Icon className="h-4 w-4 text-scientific" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        <p className="mt-0.5 text-sm font-medium text-foreground">{value}</p>
        {sub && (
          <p className="mt-0.5 text-[12px] text-muted-foreground">{sub}</p>
        )}
      </div>
    </li>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-[12px] font-medium text-foreground">
        {label}
        {required && <span className="ml-0.5 text-scientific">*</span>}
      </Label>
      {children}
      {error && (
        <p className="text-[11px] text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

// Re-export icons used elsewhere for CV page print button
export { Printer, FileDown };
