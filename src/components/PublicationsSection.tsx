import { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, Search } from 'lucide-react';
import {
  PROFILE,
  PUBLICATIONS,
  formatBibtex,
  type Publication,
  type PublicationCategory,
} from '../data/profileData';

type FilterCategory = 'all' | PublicationCategory;
type SortMode = 'cv' | 'citations' | 'year';

function renderAuthorsWithHighlight(authors: string) {
  const parts = authors.split(/(Sattar, M\. A\.)/g);
  return parts.map((part, i) =>
    part === 'Sattar, M. A.' ? (
      <strong key={i} className="font-semibold text-[#0F172A]">
        {part}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export function PublicationsSection() {
  const [category, setCategory] = useState<FilterCategory>('all');
  const [sortMode, setSortMode] = useState<SortMode>('cv');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const counts = useMemo(() => {
    return {
      all: PUBLICATIONS.length,
      journal: PUBLICATIONS.filter((p) => p.category === 'journal').length,
      preprint: PUBLICATIONS.filter((p) => p.category === 'preprint').length,
      conference: PUBLICATIONS.filter((p) => p.category === 'conference').length,
      thesis: PUBLICATIONS.filter((p) => p.category === 'thesis').length,
    };
  }, []);

  const filteredPublications = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const matched = PUBLICATIONS.filter((pub) => {
      if (category !== 'all' && pub.category !== category) return false;
      if (!normalizedQuery) return true;
      const haystack = `${pub.id} ${pub.title} ${pub.authors} ${pub.venue} ${pub.year} ${pub.note ?? ''}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });

    return [...matched].sort((a, b) => {
      if (sortMode === 'citations') {
        const diff = (b.citations ?? -1) - (a.citations ?? -1);
        return diff !== 0 ? diff : b.year - a.year;
      }
      if (sortMode === 'year') {
        const diff = b.year - a.year;
        return diff !== 0 ? diff : (b.citations ?? 0) - (a.citations ?? 0);
      }
      return a.orderIndex - b.orderIndex;
    });
  }, [category, query, sortMode]);

  const handleCopyBibtex = async (pub: Publication) => {
    const bibtex = formatBibtex(pub);
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopiedId(pub.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === pub.id ? null : current));
      }, 2000);
    } catch {
      // Fallback copy for restricted iframe environments
      const textarea = document.createElement('textarea');
      textarea.value = bibtex;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedId(pub.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === pub.id ? null : current));
      }, 2000);
    }
  };

  return (
    <section id="publications" className="border-t border-[#E2E8F0] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#64748B]">02 · Publications Archive</p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#0F172A] sm:text-4xl">
              Selected &amp; Complete Bibliography
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              21 peer-reviewed journal articles, 1 preprint under review, 3 conference contributions, and 2 theses. Citation counts sourced from Google Scholar, September 2026.
            </p>
          </div>

          <a
            href={PROFILE.scholarUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-[#1B3A5C] underline decoration-[#CBD5E1] underline-offset-4 transition-colors duration-150 hover:decoration-[#1B3A5C] lg:self-end"
          >
            View Google Scholar profile
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Filter Bar, Search, and Sort */}
        <div className="mt-10 flex flex-col gap-4 border-y border-[#E2E8F0] py-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F1F5F9] p-1"
            role="tablist"
            aria-label="Filter publications by type"
          >
            {(
              [
                { id: 'all', label: `All (${counts.all})` },
                { id: 'journal', label: `Journals (${counts.journal})` },
                { id: 'preprint', label: `Preprints (${counts.preprint})` },
                { id: 'conference', label: `Conferences (${counts.conference})` },
                { id: 'thesis', label: `Theses (${counts.thesis})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={category === tab.id}
                onClick={() => setCategory(tab.id)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A5C] ${
                  category === tab.id
                    ? 'bg-white text-[#0F172A] shadow-xs'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, venue, author, year…"
                aria-label="Search publications"
                className="h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8F9FB] pr-3 pl-9 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#1B3A5C] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="pub-sort" className="whitespace-nowrap text-xs text-[#64748B]">
                Sort by
              </label>
              <select
                id="pub-sort"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="h-10 rounded-lg border border-[#E2E8F0] bg-[#F8F9FB] px-3 text-xs font-medium text-[#0F172A] focus:border-[#1B3A5C] focus:bg-white focus:outline-none"
              >
                <option value="cv">CV Order</option>
                <option value="citations">Most Cited</option>
                <option value="year">Newest First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Publications List */}
        {filteredPublications.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-sm text-[#475569]">
              No publications matched “{query}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
              }}
              className="mt-3 text-xs font-medium text-[#1B3A5C] underline underline-offset-4 hover:text-[#132A43]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <ol className="divide-y divide-[#E2E8F0]">
            {filteredPublications.map((pub) => (
              <li
                key={pub.id}
                className="grid grid-cols-1 gap-3 py-5 md:grid-cols-[72px_1fr_auto] md:items-start md:gap-6"
              >
                {/* Index & Year */}
                <div className="flex items-baseline gap-2 md:block">
                  <span className="font-mono text-xs font-medium tabular-nums text-[#1B3A5C]">
                    {pub.id}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#64748B] md:mt-0.5 md:block">
                    {pub.year}
                  </span>
                </div>

                {/* Citation Body */}
                <div className="min-w-0">
                  <h3 className="text-[15px] font-semibold leading-snug text-[#0F172A]">
                    {pub.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    {renderAuthorsWithHighlight(pub.authors)}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B]">
                    <span className="font-serif italic text-[#334155]">
                      {pub.venue}
                    </span>
                    {pub.details && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{pub.details}</span>
                      </>
                    )}
                    {typeof pub.citations === 'number' && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono font-medium tabular-nums text-[#1B3A5C]">
                          {pub.citations} {pub.citations === 1 ? 'citation' : 'citations'}
                        </span>
                      </>
                    )}
                    {pub.note && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#334155]">{pub.note}</span>
                      </>
                    )}
                    {pub.doi && (
                      <>
                        <span aria-hidden="true">·</span>
                        <a
                          href={`https://doi.org/${pub.doi}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[#1B3A5C] underline decoration-[#CBD5E1] underline-offset-2 hover:decoration-[#1B3A5C]"
                        >
                          DOI: {pub.doi}
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </>
                    )}
                  </div>
                </div>

                {/* BibTeX Action */}
                <div className="flex items-center md:justify-end">
                  <button
                    type="button"
                    onClick={() => handleCopyBibtex(pub)}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-[#E2E8F0] bg-[#F8F9FB] px-3 py-1.5 text-xs font-medium text-[#334155] transition-colors duration-150 hover:border-[#CBD5E1] hover:bg-white hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A5C]"
                  >
                    {copiedId === pub.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#1B3A5C]" aria-hidden="true" />
                        Copied BibTeX
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy BibTeX
                      </>
                    )}
                  </button>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
