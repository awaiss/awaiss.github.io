import { useState } from 'react';
import {
  GRANTS_AND_FUNDING,
  RESEARCH_TRACKS,
  TECHNICAL_COMPETENCE,
} from '../data/profileData';

type GrantFilter = 'all' | 'funded' | 'proposal';

export function ResearchSection() {
  const [grantFilter, setGrantFilter] = useState<GrantFilter>('all');

  const visibleGrants = GRANTS_AND_FUNDING.filter((item) => {
    if (grantFilter === 'all') return true;
    return item.kind === grantFilter;
  });

  return (
    <section id="research" className="border-t border-[#E2E8F0] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-[#64748B]">01 · Research Programme</p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#0F172A] sm:text-4xl">
            From raw physical waveforms to reliable decisions
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#334155]">
            My research spans sensor physics, experimental calibration, inverse reconstruction, and machine learning—bridging living biological systems and industrial multiphase processes through non-invasive measurement.
          </p>
        </div>

        {/* Three Core Research Tracks */}
        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[#E2E8F0] pt-10 lg:grid-cols-3 lg:gap-12">
          {RESEARCH_TRACKS.map((track) => (
            <article key={track.index} className="flex flex-col">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs tabular-nums text-[#64748B]">
                  {track.index}.
                </span>
                <h3 className="font-serif text-xl font-medium text-[#0F172A]">
                  {track.title}
                </h3>
              </div>
              <p className="mt-2 text-xs text-[#64748B]">{track.affiliation}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#334155]">
                {track.summary}
              </p>
              <ul className="mt-5 space-y-3 border-t border-[#E2E8F0] pt-4 text-sm leading-relaxed text-[#334155]">
                {track.highlights.map((item, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#1B3A5C]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Grants & Funding Ledger */}
        <div className="mt-20 border-t border-[#E2E8F0] pt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-serif text-2xl font-medium text-[#0F172A]">
                Research Funding &amp; Grant Portfolio
              </h3>
              <p className="mt-1.5 text-sm text-[#475569]">
                Competitively awarded European and Swedish funding alongside active independent research proposals.
              </p>
            </div>

            <div
              className="inline-flex items-center self-start rounded-lg bg-[#F1F5F9] p-1 sm:self-auto"
              role="tablist"
              aria-label="Filter grants and funding"
            >
              {(
                [
                  { id: 'all', label: 'All (8)' },
                  { id: 'funded', label: 'Awarded (3)' },
                  { id: 'proposal', label: 'Proposals (5)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={grantFilter === tab.id}
                  onClick={() => setGrantFilter(tab.id)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A5C] ${
                    grantFilter === tab.id
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
            {visibleGrants.map((grant) => (
              <div
                key={grant.acronym}
                className="grid grid-cols-1 gap-3 py-5 md:grid-cols-[200px_1fr_160px] md:items-baseline md:gap-8"
              >
                <div>
                  <p className="font-mono text-sm font-medium text-[#0F172A]">
                    {grant.acronym}
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748B]">{grant.funder}</p>
                </div>

                <div>
                  <p className="font-medium text-[#0F172A]">{grant.title}</p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {grant.role} · {grant.periodOrScope}
                  </p>
                  {grant.description && (
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#334155]">
                      {grant.description}
                    </p>
                  )}
                </div>

                <div className="md:text-right">
                  <span
                    className={`font-mono text-xs ${
                      grant.status === 'Awarded' || grant.status === 'Seal of Excellence'
                        ? 'font-medium text-[#1B3A5C]'
                        : grant.status === 'Not funded'
                          ? 'text-[#64748B]'
                          : 'text-[#334155]'
                    }`}
                  >
                    {grant.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Competence Definition Matrix */}
        <div className="mt-20 border-t border-[#E2E8F0] pt-12">
          <div className="max-w-2xl">
            <h3 className="font-serif text-2xl font-medium text-[#0F172A]">
              Technical Competence
            </h3>
            <p className="mt-1.5 text-sm text-[#475569]">
              Instrumentation, signal analysis, mathematical modelling, closed-loop control, and full-stack software deployment.
            </p>
          </div>

          <dl className="mt-8 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
            {TECHNICAL_COMPETENCE.map((row) => (
              <div
                key={row.domain}
                className="grid grid-cols-1 gap-2 py-4 md:grid-cols-[240px_1fr] md:gap-8"
              >
                <dt className="text-sm font-semibold text-[#0F172A]">{row.domain}</dt>
                <dd className="text-sm leading-relaxed text-[#334155]">{row.skills}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
