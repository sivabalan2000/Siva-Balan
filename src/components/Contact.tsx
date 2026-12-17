import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Info,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const CONTACT_ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() || '';

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  const email = values.email.trim();
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please share a message of at least 10 characters.';
  }
  return errors;
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'draft-ready' | 'sent' | 'error'>('idle');
  const [serverError, setServerError] = useState('');

  const isBackendConnected = CONTACT_ENDPOINT.length > 0;

  const formattedSubject =
    values.subject.trim() || `Portfolio inquiry from ${values.name.trim() || 'a visitor'}`;
  const formattedBody = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    '',
    values.message.trim(),
  ].join('\n');

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    formattedSubject
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyDraft = async () => {
    const fullText = `To: ${PROFILE.email}\nSubject: ${formattedSubject}\n\n${formattedBody}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2400);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState === 'draft-ready' || submitState === 'error') {
      setSubmitState('idle');
      setServerError('');
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!isBackendConnected) {
      // Do not fabricate a sent confirmation; expose real mailto & copy actions.
      setSubmitState('draft-ready');
      return;
    }

    setSubmitting(true);
    setServerError('');
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: formattedSubject,
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}.`);
      }

      setSubmitState('sent');
      setValues(INITIAL_VALUES);
    } catch (err) {
      setSubmitState('error');
      setServerError(
        err instanceof Error
          ? err.message
          : 'Unable to reach the contact endpoint. You can send an email directly instead.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left contact details column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs tabular-nums text-[#60A5FA] mb-3">
                06. Contact
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Let’s start a conversation.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-400">
                Interested in collaborating or discussing Software Engineer, Full Stack Python, or Generative AI roles? Reach out directly via email or connect online.
              </p>

              {/* Direct metadata list */}
              <dl className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                <div className="py-5">
                  <dt className="text-xs text-slate-400">Name</dt>
                  <dd className="mt-1 font-display text-lg font-medium text-white">
                    {PROFILE.fullName}
                  </dd>
                </div>

                <div className="py-5">
                  <dt className="flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Location</span>
                  </dt>
                  <dd className="mt-1 text-base font-medium text-slate-200">
                    {PROFILE.location}
                  </dd>
                </div>

                <div className="py-5">
                  <dt className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email</span>
                  </dt>
                  <dd className="mt-1 flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="truncate text-base font-medium text-slate-200 transition-colors hover:text-[#60A5FA]"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/12 px-3 text-xs font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:border-white/25 hover:bg-white/[0.06] hover:text-white cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>
              </dl>

              {/* Direct channel action buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-4 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#2563EB]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Email</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-4 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-4 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right contact form column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] glass-panel p-7 sm:p-10">
              <div aria-hidden="true" className="top-specular absolute inset-x-0 top-0 h-px" />

              <h3 className="font-display text-xl font-semibold text-white">
                Write a message
              </h3>

              {!isBackendConnected ? (
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-white/[0.1] bg-white/[0.03] p-4 text-xs sm:text-sm text-slate-300">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <p className="leading-relaxed">
                    No live mail backend is connected yet. Submitting this form validates your note and prepares a pre-filled email you can open in your mail app or copy directly to{' '}
                    <span className="font-medium text-white">{PROFILE.email}</span>.
                  </p>
                </div>
              ) : null}

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-200 mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your name"
                      className="h-12 w-full rounded-lg border border-white/12 bg-[#080B14]/80 px-4 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#3B82F6] focus:outline-none"
                    />
                    {errors.name ? (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-200 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@example.com"
                      className="h-12 w-full rounded-lg border border-white/12 bg-[#080B14]/80 px-4 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#3B82F6] focus:outline-none"
                    />
                    {errors.email ? (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-slate-200 mb-2"
                  >
                    Subject <span className="text-slate-400 font-normal">(optional)</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    placeholder="Role inquiry, collaboration, or question"
                    className="h-12 w-full rounded-lg border border-white/12 bg-[#080B14]/80 px-4 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-200 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Share a brief note about your opportunity or project..."
                    className="w-full resize-y rounded-lg border border-white/12 bg-[#080B14]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#3B82F6] focus:outline-none"
                  />
                  {errors.message ? (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  ) : null}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-6 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#2563EB] disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {submitting
                        ? 'Sending...'
                        : isBackendConnected
                          ? 'Send Message'
                          : 'Prepare Email Draft'}
                    </span>
                  </button>
                </div>
              </form>

              {/* Honest disconnected-mode draft handoff */}
              {submitState === 'draft-ready' ? (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-[#3B82F6]/30 bg-[#3B82F6]/[0.08] p-5"
                >
                  <p className="text-sm font-medium text-white">
                    Draft ready — not sent yet
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Because no mail server is connected, open this message in your email app or copy it below to send it to {PROFILE.email}.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-white px-4 text-sm font-medium text-[#080B14] whitespace-nowrap shrink-0 transition-colors hover:bg-slate-200"
                    >
                      <span>Open in Email App</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-white/20 px-4 text-sm font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors hover:bg-white/[0.08] cursor-pointer"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : null}

              {/* Real backend success */}
              {submitState === 'sent' ? (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-3 rounded-xl border border-[#22D3EE]/30 bg-[#22D3EE]/[0.08] p-4 text-sm text-slate-100"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                  <span>
                    Thank you. Your message has been delivered to the configured contact endpoint.
                  </span>
                </div>
              ) : null}

              {/* Real backend error */}
              {submitState === 'error' ? (
                <div
                  role="alert"
                  className="mt-6 flex items-start gap-3 rounded-xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-100"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
                  <span>
                    {serverError}{' '}
                    <a href={mailtoHref} className="underline underline-offset-4 hover:text-white">
                      Open in email app
                    </a>
                    .
                  </span>
                </div>
              ) : null}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
