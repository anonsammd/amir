'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, CheckCircle2, AlertCircle, Mail, MessageSquare, Phone, Film } from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email address'),
  projectType: z.string().min(1, 'Please select a project type'),
  phoneNumber: z
    .string()
    .trim()
    .refine((val) => val === '' || val.length >= 6, 'Please enter a valid phone number')
    .optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormInputs = z.infer<typeof contactSchema>;

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fallbackInfo, setFallbackInfo] = useState<string | null>(null);

  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact@dopexcreation.com';
  const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormInputs>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      projectType: 'Short-Form Reel (9:16)',
      phoneNumber: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormInputs) => {
    setIsSubmitting(true);
    setSubmitSuccess(null);
    setSubmitError(null);
    setFallbackInfo(null);

    try {
      if (formspreeEndpoint) {
        const res = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });

        if (!res.ok) {
          throw new Error('Failed to send message via Formspree.');
        }

        setSubmitSuccess('Thank you! Your message has been sent successfully.');
        reset();
      } else {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        const json = await res.json();

        if (!res.ok) {
          throw new Error(json.error || 'Failed to submit inquiry.');
        }

        setSubmitSuccess(json.message || 'Thank you! Your message has been sent successfully.');
        if (json.fallbackMode) {
          setFallbackInfo(json.contactEmail || contactEmail);
        }
        reset();
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Something went wrong. Please try emailing directly.';
      setSubmitError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    'w-full px-4 py-3.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] focus:border-[#FF3030] focus:ring-2 focus:ring-[#FF3030]/20 text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 text-sm focus:outline-none transition-all';

  return (
    <section
      id="contact"
      className="py-24 bg-[var(--bg-primary)] relative overflow-hidden border-t border-[var(--border-subtle)] transition-colors duration-300"
    >
      {/* Background Red Glow Accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-red-radial rounded-full pointer-events-none blur-3xl opacity-25 dark:opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] mb-4 shadow-sm">
            <Mail className="w-3.5 h-3.5 text-[var(--brand-red-text)]" />
            <span className="text-xs font-semibold tracking-[0.18em] text-[var(--text-muted)] uppercase">
              LET&apos;S CONNECT
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)] uppercase tracking-tight mb-4">
            HAVE A PROJECT <span className="text-gradient-pure-red">IN MIND?</span>
          </h2>

          <p className="text-base sm:text-lg text-[var(--text-muted)] font-normal leading-relaxed">
            Let&apos;s turn your footage into something worth watching.
          </p>
        </div>

        <div className="studio-card max-w-2xl mx-auto rounded-3xl p-6 sm:p-10">
          {submitSuccess ? (
            <div className="flex flex-col items-center justify-center text-center py-8">
              <div className="w-16 h-16 rounded-full bg-[#FF3030]/10 border border-[#FF3030]/30 text-[var(--brand-red-text)] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">Message Sent!</h3>
              <p className="text-sm text-[var(--text-muted)] max-w-md mb-6">{submitSuccess}</p>
              {fallbackInfo && (
                <div className="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs text-[var(--text-muted)] mb-6">
                  Direct Email:{' '}
                  <a href={`mailto:${fallbackInfo}`} className="text-[var(--brand-red-text)] font-bold underline">
                    {fallbackInfo}
                  </a>
                </div>
              )}
              <button
                type="button"
                onClick={() => setSubmitSuccess(null)}
                className="px-6 py-3 rounded-full bg-[var(--bg-secondary)] hover:bg-[#FF3030] text-[var(--text-primary)] hover:text-white border border-[var(--border-subtle)] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {submitError && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-[#A90F20]/10 border border-[#A90F20]/40 text-[var(--text-primary)] text-xs">
                  <AlertCircle className="w-5 h-5 text-[var(--brand-red-text)] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold mb-0.5">Submission Error</p>
                    <p className="text-[var(--text-muted)]">{submitError}</p>
                    <p className="mt-2 text-[var(--text-muted)]">
                      Or email directly at:{' '}
                      <a href={`mailto:${contactEmail}`} className="text-[var(--brand-red-text)] underline font-bold">
                        {contactEmail}
                      </a>
                    </p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name Input */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-2"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    {...register('name')}
                    placeholder="e.g. Alex Morgan"
                    className={inputBaseClass}
                  />
                  {errors.name && (
                    <p className="text-xs text-[var(--brand-red-text)] mt-1.5 font-medium">{errors.name.message}</p>
                  )}
                </div>

                {/* Email Input */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-2"
                  >
                    Your Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    {...register('email')}
                    placeholder="e.g. alex@example.com"
                    className={inputBaseClass}
                  />
                  {errors.email && (
                    <p className="text-xs text-[var(--brand-red-text)] mt-1.5 font-medium">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Project Type Dropdown */}
                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="block text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-2"
                  >
                    <Film className="w-3.5 h-3.5 inline mr-1.5 text-[var(--brand-red-text)]" />
                    Project Type *
                  </label>
                  <select
                    id="contact-project-type"
                    {...register('projectType')}
                    className={inputBaseClass}
                  >
                    <option value="Short-Form Reel (9:16)">Short-Form Reel (9:16)</option>
                    <option value="YouTube Long-Form Edit">YouTube Long-Form Edit</option>
                    <option value="Brand / Commercial Ad">Brand / Commercial Ad</option>
                    <option value="Branding">Branding</option>
                    <option value="Social Media Marketing">Social Media Marketing</option>
                    <option value="Motion Graphics">Motion Graphics</option>
                    <option value="Graphic Design">Graphic Design</option>
                    <option value="Other Creative Work">Other Creative Work</option>
                  </select>
                  {errors.projectType && (
                    <p className="text-xs text-[var(--brand-red-text)] mt-1.5 font-medium">{errors.projectType.message}</p>
                  )}
                </div>

                {/* Phone Number Input (Optional) */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-2"
                  >
                    <Phone className="w-3.5 h-3.5 inline mr-1.5 text-[var(--brand-red-text)]" />
                    Phone Number <span className="font-medium lowercase opacity-75">(optional)</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    {...register('phoneNumber')}
                    placeholder="e.g. +91 XXXXX XXXXX"
                    className={inputBaseClass}
                  />
                  {errors.phoneNumber && (
                    <p className="text-xs text-[var(--brand-red-text)] mt-1.5 font-medium">{errors.phoneNumber.message}</p>
                  )}
                </div>
              </div>

              {/* Message Input */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-2"
                >
                  <MessageSquare className="w-3.5 h-3.5 inline mr-1.5 text-[var(--brand-red-text)]" />
                  Project Overview *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  {...register('message')}
                  placeholder="Describe your footage, project scope, desired style, or deadline..."
                  className={`${inputBaseClass} resize-none`}
                />
                {errors.message && (
                  <p className="text-xs text-[var(--brand-red-text)] mt-1.5 font-medium">{errors.message.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[52px] py-4 rounded-xl bg-[#FF3030] hover:bg-[#A90F20] disabled:opacity-50 text-white text-sm font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(255,48,48,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3030] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-surface)] cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Sending Inquiry...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Project Inquiry</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
