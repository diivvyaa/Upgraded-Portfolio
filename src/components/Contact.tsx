import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, ChevronDown, Copy, Mail } from 'lucide-react';
import { CONTACT, QUICK_CONTACT_TOPICS } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: QUICK_CONTACT_TOPICS[0].subject,
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      setEmailCopied(false);
    }
  };

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!data.email.trim() || !EMAIL_PATTERN.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim()) {
      next.subject = 'Please pick or enter a subject.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      next.message = 'Please enter at least a brief note.';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setSubmittedData({ ...values });
    setValues(INITIAL_VALUES);
    setErrors({});
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!submittedData) return;
    const text = [
      `To: ${CONTACT.email}`,
      `From: ${submittedData.name} (${submittedData.email})`,
      `Subject: ${submittedData.subject}`,
      '',
      submittedData.message,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#DED4C5] bg-[#FAF6F0] py-16 md:py-22"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="11"
            title="Contact"
            subtitle="Let's connect"
            description={CONTACT.intro}
            className="mb-8 md:mb-10"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5 space-y-3">
            {CONTACT.links.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 border border-[#DED4C5] bg-[#FFFDFA] p-5"
              >
                <div className="min-w-0">
                  <p className="text-[12px] font-medium text-[#6E2130]">
                    {item.label}
                  </p>
                  <a
                    href={item.href}
                    target={item.href?.startsWith('mailto:') ? undefined : '_blank'}
                    rel={
                      item.href?.startsWith('mailto:')
                        ? undefined
                        : 'noopener noreferrer'
                    }
                    className="mt-1 inline-flex items-center gap-1.5 text-[15px] text-[#1C1817] hover:text-[#6E2130] transition-colors break-all"
                  >
                    <span>{item.value}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                {item.id === 'email' && (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 border border-[#DED4C5] bg-[#FAF6F0] px-3 py-1.5 text-[12px] font-medium text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#6E2130]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            ))}

            <a
              href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(
                values.subject || 'Hello from Your Portfolio'
              )}`}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#1C1817] px-5 py-2.5 text-[13.5px] font-medium text-[#FAF6F0] hover:bg-[#6E2130] transition-colors"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Open Mail App Directly</span>
            </a>
          </Reveal>

          <Reveal delay={60} className="lg:col-span-7">
            <div className="border border-[#DED4C5] bg-[#FFFDFA] p-6 sm:p-7">
              {submittedData ? (
                <div role="status" aria-live="polite" className="animate-panel-swap">
                  <p className="text-[12.5px] font-medium text-[#6E2130]">
                    Draft ready
                  </p>
                  <h3 className="mt-1 font-serif text-[26px] font-medium text-[#1C1817]">
                    Thanks, {submittedData.name}
                  </h3>
                  <div className="mt-4 border border-[#E4DACB] bg-[#FAF6F0] p-4 text-[14px] text-[#2F2A27]">
                    <p>
                      <span className="font-medium text-[#6C6158]">Subject:</span>{' '}
                      {submittedData.subject}
                    </p>
                    <p className="mt-2 whitespace-pre-wrap border-t border-[#E4DACB] pt-2">
                      {submittedData.message}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <a
                      href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(
                        submittedData.subject
                      )}&body=${encodeURIComponent(
                        `Hi Divyanshi,\n\n${submittedData.message}\n\n— ${submittedData.name}\n${submittedData.email}`
                      )}`}
                      className="inline-flex min-h-[42px] items-center gap-2 bg-[#6E2130] px-5 py-2 text-[13.5px] font-medium text-[#FAF6F0] hover:bg-[#4F1520] transition-colors"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-[42px] items-center gap-2 border border-[#DED4C5] bg-[#FAF6F0] px-4 py-2 text-[13.5px] font-medium text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="inline-flex min-h-[42px] items-center border border-[#DED4C5] px-4 py-2 text-[13px] font-medium text-[#4B433E] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
                    >
                      New draft
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Real Topic dropdown */}
                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-[12.5px] font-medium text-[#1C1A19]"
                    >
                      Topic
                    </label>
                    <div className="relative mt-1.5">
                      <select
                        id="contact-topic"
                        value={values.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        className="block min-h-[44px] w-full appearance-none border border-[#D8D0C4] bg-[#FAF8F4] py-2.5 pl-3.5 pr-10 text-[14.5px] text-[#1C1A19] focus:border-[#63222E] focus:outline-none cursor-pointer"
                      >
                        {QUICK_CONTACT_TOPICS.map((topic) => (
                          <option key={topic.label} value={topic.subject}>
                            {topic.label} — {topic.subject}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#6E2130]"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[12.5px] font-medium text-[#1C1A19]"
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
                        placeholder="Your name"
                        className={`mt-1.5 block min-h-[44px] w-full border bg-[#FAF8F4] px-3.5 py-2 text-[14.5px] text-[#1C1A19] placeholder:text-[#8E857C] focus:border-[#63222E] focus:outline-none ${
                          errors.name ? 'border-[#8B2335]' : 'border-[#D8D0C4]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-[12px] text-[#8B2335]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[12.5px] font-medium text-[#1C1A19]"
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
                        placeholder="you@example.com"
                        className={`mt-1.5 block min-h-[44px] w-full border bg-[#FAF8F4] px-3.5 py-2 text-[14.5px] text-[#1C1A19] placeholder:text-[#8E857C] focus:border-[#63222E] focus:outline-none ${
                          errors.email ? 'border-[#8B2335]' : 'border-[#D8D0C4]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-[12px] text-[#8B2335]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[12.5px] font-medium text-[#1C1A19]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Write a short note..."
                      className={`mt-1.5 block w-full resize-y border bg-[#FAF8F4] px-3.5 py-2.5 text-[14.5px] text-[#1C1A19] placeholder:text-[#8E857C] focus:border-[#63222E] focus:outline-none ${
                        errors.message ? 'border-[#8B2335]' : 'border-[#D8D0C4]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-[12px] text-[#8B2335]">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center bg-[#6E2130] px-6 py-2.5 text-[14px] font-medium text-[#FAF6F0] hover:bg-[#4F1520] transition-colors cursor-pointer"
                  >
                    Prepare Email Draft
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
