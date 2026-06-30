"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Loader2, Mail, MapPin, Send } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FloatingField } from "@/components/common/FloatingField";
import { Button } from "@/components/ui/button";
import { MagneticWrap } from "@/components/common/MagneticWrap";
import { socialLinks } from "@/data/nav";
import { siteConfig } from "@/constants/site";

interface FormState {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;
type SubmitStatus = "idle" | "submitting" | "success";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Please tell us your name.";
  if (!values.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!EMAIL_PATTERN.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Tell us a bit more (at least 10 characters).";
  }
  return errors;
}

export function Contact() {
  const [values, setValues] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    await new Promise((resolve) => setTimeout(resolve, 1400));
    setStatus("success");
  }

  function handleReset() {
    setValues({ name: "", email: "", message: "" });
    setErrors({});
    setStatus("idle");
  }

  return (
    <section id="contact" className="relative px-6 py-28 sm:px-10 sm:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[60%] bg-gradient-to-b from-accent-purple/10 via-transparent to-transparent"
      />
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-10">
            <SectionHeading
              eyebrow="Get in touch"
              title={
                <>
                  Let&apos;s build something <span className="text-gradient">remarkable</span>.
                </>
              }
              description="Have a project in mind? Tell us about it — we typically respond within one business day."
            />

            <div className="flex flex-col gap-4">
              <a
                href={`mailto:${siteConfig.email}`}
                className="glass group flex items-center justify-between rounded-2xl p-5 transition-colors hover:border-white/20"
                data-cursor-hover
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 ring-1 ring-white/10">
                    <Mail className="h-5 w-5 text-accent-cyan" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs text-muted-dim">Email us</span>
                    <span className="text-sm font-medium">{siteConfig.email}</span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              <div className="glass flex items-center gap-4 rounded-2xl p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-accent-purple/20 to-accent-cyan/20 ring-1 ring-white/10">
                  <MapPin className="h-5 w-5 text-accent-cyan" />
                </span>
                <div className="flex flex-col">
                  <span className="text-xs text-muted-dim">Based in</span>
                  <span className="text-sm font-medium">{siteConfig.location}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <MagneticWrap key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      data-cursor-hover
                      className="glass flex h-11 w-11 items-center justify-center rounded-full text-muted transition-colors hover:text-foreground"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  </MagneticWrap>
                );
              })}
            </div>
          </div>

          <div className="glass-strong relative overflow-hidden rounded-3xl p-7 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent-purple/20 blur-3xl"
            />
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center justify-center gap-4 py-16 text-center"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-cyan/15 text-accent-cyan"
                  >
                    <CheckCircle2 className="h-8 w-8" />
                  </motion.span>
                  <h3 className="font-display text-2xl font-semibold">Message sent</h3>
                  <p className="max-w-xs text-sm text-muted">
                    Thanks for reaching out. We&apos;ll get back to you within one business day.
                  </p>
                  <Button variant="outline" size="sm" onClick={handleReset} className="mt-2">
                    Send another message
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex flex-col gap-5"
                >
                  <FloatingField
                    id="name"
                    name="name"
                    label="Your name"
                    value={values.name}
                    onChange={handleChange}
                    error={errors.name}
                    required
                  />
                  <FloatingField
                    id="email"
                    name="email"
                    type="email"
                    label="Email address"
                    value={values.email}
                    onChange={handleChange}
                    error={errors.email}
                    required
                  />
                  <FloatingField
                    id="message"
                    name="message"
                    as="textarea"
                    label="Tell us about your project"
                    value={values.message}
                    onChange={handleChange}
                    error={errors.message}
                    required
                  />

                  <Button type="submit" size="lg" disabled={status === "submitting"} className="mt-2">
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
