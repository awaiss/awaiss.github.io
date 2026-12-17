import { type FormEvent, useState } from 'react';
import { Check, Copy, Download, ExternalLink, Mail } from 'lucide-react';
import { CV_PDF_URL, PROFILE, REFERENCES } from '../data/profileData';

const INQUIRY_TOPICS = [
  'Research Collaboration',
  'ERC / Grant Partnership',
  'Process Tomography Consulting',
  'Invited Talk / Teaching',
  'Student Supervision / General',
] as const;

export function ContactSection() {
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderAffiliation, setSenderAffiliation] = useState('');
  const [topic, setTopic] = useState<(typeof INQUIRY_TOPICS)[number]>('Research Collaboration');
  const [message, setMessage] = useState('');
  const [composerStatus, setComposerStatus] = useState<string | null>(null);

  const copyText = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedValue(key);
    window.setTimeout(() => {
      setCopiedValue((curr) => (curr === key ? null : curr));
    }, 2000);
  };

  const buildEmailBody = () => {
    const intro = senderName
      ? `From: ${senderName}${senderAffiliation ? ` (${senderAffiliation})` : ''}\n`
      : '';
    return `${intro}Topic: ${topic}\n\n${message || 'Dear Dr. Sattar,\n\nI would like to connect regarding...'}`;
  };

  const handleOpenMailClient = (event: FormEvent) => {
    event.preventDefault();
    const subject = encodeURIComponent(`[${topic}] Inquiry via Academic Portfolio`);
    const body = encodeURIComponent(buildEmailBody());
    window.location.href = `mailto:${PROFILE.emailAcademic}?cc=${PROFILE.emailPersonal}&subject=${subject}&body=${body}`;
    setComposerStatus('Opened your default email client with the formatted inquiry.');
  };

  const handleCopyInquiry = async () => {
    const fullText = `To: ${PROFILE.emailAcademic}\nSubject: [${topic}] Inquiry\n\n${buildEmailBody()}`;
    await copyText(fullText, 'inquiry');
    setComposerStatus('Inquiry copied to clipboard—paste directly into your email client.');
  };

  return (
    <section id="contact" className="border-t border-[#E2E8F0] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Academic References */}
        <div>
          <p className="font-mono text-xs text-[#64748B]">05 · References &amp; Correspondence</p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#0F172A] sm:text-4xl">
            Academic References
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 border-y border-[#E2E8F0] py-8 md:grid-cols-2 lg:gap-10">
            {REFERENCES.map((ref) => (
              <div key={ref.email} className="flex flex-col justify-between gap-2">
                <div>
                  <h3 className="font-serif text-lg font-medium text-[#0F172A]">{ref.name}</h3>
                  <p className="mt-0.5 text-sm text-[#334155]">{ref.title}</p>
                  <p className="text-xs text-[#64748B]">{ref.institution}</p>
                </div>
                <div className="mt-1 flex items-center gap-3">
                  <a
                    href={`mailto:${ref.email}`}
                    className="font-mono text-xs text-[#1B3A5C] underline decoration-[#CBD5E1] underline-offset-4 hover:decoration-[#1B3A5C]"
                  >
                    {ref.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(ref.email, ref.email)}
                    className="inline-flex items-center gap-1 text-xs text-[#64748B] hover:text-[#0F172A]"
                    aria-label={`Copy email address for ${ref.name}`}
                  >
                    {copiedValue === ref.email ? (
                      <>
                        <Check className="h-3 w-3 text-[#1B3A5C]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact & Inquiry Split */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Direct Contact Details */}
          <div className="lg:col-span-5">
            <h3 className="font-serif text-2xl font-medium text-[#0F172A]">
              Direct Contact
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
              Open to international research collaborations in acoustic sensing and plant physiology, grant consortia, invited lectures, and industrial process tomography consulting.
            </p>

            <dl className="mt-8 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] text-sm">
              <div className="py-3.5">
                <dt className="text-xs text-[#64748B]">Institution</dt>
                <dd className="mt-1 font-medium text-[#0F172A]">
                  {PROFILE.institution}
                </dd>
                <dd className="text-xs text-[#475569]">{PROFILE.department}</dd>
                <dd className="text-xs text-[#64748B]">{PROFILE.location}</dd>
              </div>

              <div className="py-3.5">
                <dt className="text-xs text-[#64748B]">Academic Email</dt>
                <dd className="mt-1 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE.emailAcademic}`}
                    className="font-mono text-xs text-[#1B3A5C] underline decoration-[#CBD5E1] underline-offset-4 hover:decoration-[#1B3A5C]"
                  >
                    {PROFILE.emailAcademic}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(PROFILE.emailAcademic, 'academic')}
                    className="inline-flex items-center gap-1 text-xs text-[#64748B] hover:text-[#0F172A]"
                  >
                    {copiedValue === 'academic' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#1B3A5C]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="text-xs text-[#64748B]">Direct Email</dt>
                <dd className="mt-1 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE.emailPersonal}`}
                    className="font-mono text-xs text-[#1B3A5C] underline decoration-[#CBD5E1] underline-offset-4 hover:decoration-[#1B3A5C]"
                  >
                    {PROFILE.emailPersonal}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(PROFILE.emailPersonal, 'personal')}
                    className="inline-flex items-center gap-1 text-xs text-[#64748B] hover:text-[#0F172A]"
                  >
                    {copiedValue === 'personal' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#1B3A5C]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="text-xs text-[#64748B]">Telephone</dt>
                <dd className="mt-1 font-mono text-xs tabular-nums text-[#0F172A]">
                  <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="hover:underline">
                    {PROFILE.phone}
                  </a>
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="text-xs text-[#64748B]">Scholarly Profiles &amp; Dossier</dt>
                <dd className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
                  <a
                    href={PROFILE.scholarUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#1B3A5C] underline decoration-[#CBD5E1] underline-offset-4 hover:decoration-[#1B3A5C]"
                  >
                    Google Scholar
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#1B3A5C] underline decoration-[#CBD5E1] underline-offset-4 hover:decoration-[#1B3A5C]"
                  >
                    LinkedIn
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href={CV_PDF_URL}
                    download="Muhammad_Awais_Sattar_CV.pdf"
                    className="inline-flex items-center gap-1 text-[#1B3A5C] underline decoration-[#CBD5E1] underline-offset-4 hover:decoration-[#1B3A5C]"
                  >
                    Download CV (PDF)
                    <Download className="h-3 w-3" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Correspondence Composer */}
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-serif text-xl font-medium text-[#0F172A]">
              Prepare a Research or Consulting Inquiry
            </h3>
            <p className="mt-1.5 text-xs text-[#64748B]">
              Draft your message below to launch your email client directly or copy a pre-formatted note.
            </p>

            <form onSubmit={handleOpenMailClient} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#334155]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Prof. / Dr. / Name"
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8F9FB] px-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1B3A5C] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-affiliation"
                    className="block text-xs font-medium text-[#334155]"
                  >
                    Institution or Organisation
                  </label>
                  <input
                    id="contact-affiliation"
                    type="text"
                    value={senderAffiliation}
                    onChange={(e) => setSenderAffiliation(e.target.value)}
                    placeholder="University, lab, or company"
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8F9FB] px-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1B3A5C] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs font-medium text-[#334155]">
                  Inquiry Area
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value as (typeof INQUIRY_TOPICS)[number])}
                  className="mt-1.5 h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8F9FB] px-3 text-sm text-[#0F172A] focus:border-[#1B3A5C] focus:bg-white focus:outline-none"
                >
                  {INQUIRY_TOPICS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#334155]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Briefly outline your collaboration idea, project scope, or question…"
                  className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8F9FB] p-3 text-sm leading-relaxed text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1B3A5C] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#1B3A5C] px-4 py-2.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#132A43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A5C]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Open Email Draft
                </button>
                <button
                  type="button"
                  onClick={handleCopyInquiry}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-medium text-[#334155] transition-colors duration-150 hover:border-[#CBD5E1] hover:bg-[#F8F9FB] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A5C]"
                >
                  {copiedValue === 'inquiry' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1B3A5C]" aria-hidden="true" />
                      Copied Note
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy Formatted Note
                    </>
                  )}
                </button>
              </div>

              {composerStatus && (
                <p className="text-xs text-[#1B3A5C]" role="status">
                  {composerStatus}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
