import { useState } from 'react';
import { ArrowDown, Download, ExternalLink, Menu, X } from 'lucide-react';
import { AppointmentsSection } from './components/AppointmentsSection';
import { ContactSection } from './components/ContactSection';
import { CvModal } from './components/CvModal';
import { PublicationsSection } from './components/PublicationsSection';
import { ResearchSection } from './components/ResearchSection';
import { SensingPlate } from './components/SensingPlate';
import { TeachingSection } from './components/TeachingSection';
import { CV_PDF_URL, PROFILE, RESEARCH_METRICS } from './data/profileData';

const NAV_ITEMS = [
  { label: 'Research', href: '#research' },
  { label: 'Publications', href: '#publications' },
  { label: 'Appointments', href: '#appointments' },
  { label: 'Teaching', href: '#teaching' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-[#0F172A]">
      {/* Top Bar Contract: 3 clean zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-[#F8F9FB]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 font-serif text-lg font-medium tracking-tight text-[#0F172A]"
          >
            {PROFILE.name}
          </a>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap shrink-0 text-sm font-medium text-[#475569] underline-offset-4 transition-colors duration-150 hover:text-[#0F172A] hover:underline"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA (plus compact mobile drawer toggle on small screens) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCvModalOpen(true)}
              className="whitespace-nowrap shrink-0 rounded-lg bg-[#1B3A5C] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#132A43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A5C]"
            >
              Curriculum Vitae
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#334155] hover:bg-white md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation sheet */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#E2E8F0] bg-white px-6 py-4 md:hidden"
          >
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2.5 text-sm font-medium text-[#334155] hover:text-[#0F172A]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Hero Section: Balanced 2-column editorial split */}
        <section className="py-14 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Academic Profile & Identity */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <p className="text-xs font-medium text-[#64748B]">
                    {PROFILE.currentRole} · {PROFILE.institution}
                  </p>

                  <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                    {PROFILE.fullName}
                  </h1>

                  <p className="mt-4 font-mono text-xs leading-relaxed text-[#1B3A5C]">
                    {PROFILE.disciplines.join(' · ')}
                  </p>

                  <div className="mt-7 space-y-4 border-t border-[#E2E8F0] pt-6 text-[15px] leading-[1.7] text-[#334155]">
                    {PROFILE.summaryParagraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>

                <div className="mt-8 space-y-5">
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href="#publications"
                      className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#1B3A5C] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#132A43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A5C]"
                    >
                      Explore Publications
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={CV_PDF_URL}
                      download="Muhammad_Awais_Sattar_CV.pdf"
                      className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#94A3B8] hover:bg-[#F8F9FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A5C]"
                    >
                      <Download className="h-4 w-4 text-[#1B3A5C]" aria-hidden="true" />
                      Download CV (PDF)
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#64748B]">
                    <span>Luleå, Sweden</span>
                    <span aria-hidden="true">·</span>
                    <span>{PROFILE.memberships}</span>
                    <span aria-hidden="true">·</span>
                    <a
                      href={PROFILE.scholarUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#1B3A5C] hover:underline"
                    >
                      Google Scholar
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <span aria-hidden="true">·</span>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#1B3A5C] hover:underline"
                    >
                      LinkedIn
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Scientific Measurement Plate */}
              <div className="lg:col-span-6">
                <SensingPlate />
              </div>
            </div>

            {/* Full-Width Research Output Strip below Hero Split */}
            <div className="mt-14 border-y border-[#E2E8F0] bg-white">
              <dl className="grid grid-cols-2 divide-y divide-[#E2E8F0] sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
                {RESEARCH_METRICS.map((metric) => (
                  <div key={metric.label} className="px-5 py-5">
                    <dt className="text-xs font-medium text-[#64748B]">{metric.label}</dt>
                    <dd className="mt-1.5 font-mono text-2xl font-medium tabular-nums text-[#0F172A]">
                      {metric.value}
                    </dd>
                    <dd className="mt-1 text-[11px] leading-snug text-[#64748B]">
                      {metric.context}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <ResearchSection />
        <PublicationsSection />
        <AppointmentsSection />
        <TeachingSection />
        <ContactSection />
      </main>

      {/* Quiet Archival Footer */}
      <footer className="border-t border-[#E2E8F0] bg-white py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-4 px-6 text-xs text-[#64748B] sm:flex-row sm:items-center lg:px-8">
          <div>
            <p className="font-serif text-sm font-medium text-[#0F172A]">
              {PROFILE.fullName}
            </p>
            <p className="mt-0.5">
              {PROFILE.department} · {PROFILE.institution}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <button
              type="button"
              onClick={() => setCvModalOpen(true)}
              className="font-medium text-[#334155] hover:text-[#0F172A] hover:underline"
            >
              View CV
            </button>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.scholarUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#0F172A] hover:underline"
            >
              Google Scholar
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#0F172A] hover:underline"
            >
              LinkedIn
            </a>
            <span aria-hidden="true">·</span>
            <a href="#top" className="hover:text-[#0F172A] hover:underline">
              Back to top
            </a>
          </div>
        </div>
      </footer>

      <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}
