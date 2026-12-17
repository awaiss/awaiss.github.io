import {
  ACADEMIC_SERVICE,
  COURSES_TAUGHT,
  COURSE_EVALUATIONS,
  SUPERVISED_THESES,
} from '../data/profileData';

export function TeachingSection() {
  return (
    <section id="teaching" className="border-t border-[#E2E8F0] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-[#64748B]">04 · Teaching &amp; Mentorship</p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#0F172A] sm:text-4xl">
            Higher Education Pedagogy, Supervision &amp; Service
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#334155]">
            Formally qualified in higher education pedagogy at Luleå University of Technology, with ten distinct courses taught from first-year undergraduate to doctoral level and a mean independently administered student rating of 4.74 out of 5.00.
          </p>
        </div>

        {/* Pedagogy & Course Evaluations Split */}
        <div className="mt-12 grid grid-cols-1 gap-12 border-t border-[#E2E8F0] pt-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Pedagogical Qualification & Courses Taught */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <h3 className="font-serif text-xl font-medium text-[#0F172A]">
                Pedagogical Qualification
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                {ACADEMIC_SERVICE.pedagogy}
              </p>
            </div>

            <div className="border-t border-[#E2E8F0] pt-6">
              <h3 className="font-serif text-xl font-medium text-[#0F172A]">
                Courses Taught
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                {COURSES_TAUGHT.join(' · ')}
              </p>
            </div>

            <div className="border-t border-[#E2E8F0] pt-6">
              <h3 className="font-serif text-xl font-medium text-[#0F172A]">
                Additional Doctoral &amp; Technical Training
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#334155]">
                {ACADEMIC_SERVICE.training.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#1B3A5C]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Student Course Evaluations Table */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-xl font-medium text-[#0F172A]">
                Student Course Evaluations
              </h3>
              <span className="font-mono text-xs tabular-nums text-[#1B3A5C]">
                Mean 4.74 / 5.00 · 107 respondents · 21 items
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Nine independently administered evaluations at Riphah International University (range 4.42–5.00). Clarity of communication, fairness and timeliness of assessment, and engaging instructional strategies each achieved 5.00/5.00 across several cohorts.
            </p>

            <div className="mt-5 overflow-x-auto border-y border-[#E2E8F0]">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] text-xs text-[#64748B]">
                    <th className="py-2.5 pr-4 font-medium">Course</th>
                    <th className="py-2.5 pr-4 font-medium">Level</th>
                    <th className="py-2.5 pr-4 text-right font-medium">n</th>
                    <th className="py-2.5 text-right font-medium">Mean Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {COURSE_EVALUATIONS.map((ev) => (
                    <tr key={ev.course}>
                      <td className="py-2.5 pr-4 font-medium text-[#0F172A]">{ev.course}</td>
                      <td className="py-2.5 pr-4 text-xs text-[#64748B]">{ev.level}</td>
                      <td className="py-2.5 pr-4 text-right font-mono text-xs tabular-nums text-[#64748B]">
                        {ev.respondents}
                      </td>
                      <td className="py-2.5 text-right">
                        <div className="inline-flex items-center justify-end gap-3">
                          <div className="hidden h-1.5 w-20 overflow-hidden rounded-full bg-[#E2E8F0] sm:block">
                            <div
                              className="h-full rounded-full bg-[#1B3A5C]"
                              style={{ width: `${(ev.score / 5) * 100}%` }}
                            />
                          </div>
                          <span className="w-10 font-mono text-xs font-medium tabular-nums text-[#0F172A]">
                            {ev.score.toFixed(2)}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Research Supervision */}
        <div className="mt-16 border-t border-[#E2E8F0] pt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h3 className="font-serif text-2xl font-medium text-[#0F172A]">
              Research Supervision
            </h3>
            <p className="font-mono text-xs tabular-nums text-[#64748B]">
              7 MSc theses completed · 10 BSc final-year projects mentored · 3 student first-author papers
            </p>
          </div>

          <ol className="mt-6 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
            {SUPERVISED_THESES.map((thesis, idx) => (
              <li
                key={thesis.student}
                className="grid grid-cols-1 gap-2 py-4 md:grid-cols-[44px_1fr_auto] md:items-baseline md:gap-6"
              >
                <span className="font-mono text-xs tabular-nums text-[#64748B]">
                  0{idx + 1}.
                </span>
                <div>
                  <p className="font-medium text-[#0F172A]">{thesis.title}</p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {thesis.student} · {thesis.period}
                    {thesis.publishedVenue ? ` · ${thesis.publishedVenue}` : ''}
                  </p>
                </div>
                {thesis.publishedVenue && (
                  <span className="font-mono text-xs font-medium text-[#1B3A5C] whitespace-nowrap">
                    Peer-reviewed publication
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>

        {/* Peer Review, Academic Service & Languages */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[#E2E8F0] pt-12 lg:grid-cols-3 lg:gap-12">
          <div>
            <h3 className="font-serif text-xl font-medium text-[#0F172A]">
              Journal Peer Review
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#334155]">
              {ACADEMIC_SERVICE.reviewing.join(' · ')}
            </p>
          </div>

          <div>
            <h3 className="font-serif text-xl font-medium text-[#0F172A]">
              Memberships &amp; Governance
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#334155]">
              Member of IEEE and (ISC)² International Information System Security Certification Consortium. Former Programme In-charge for Data Science &amp; Computer Graphics (2022–2025), Head of Department (2022–2023), and Quality Circle Lead for AI &amp; Mathematics.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-xl font-medium text-[#0F172A]">Languages</h3>
            <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {ACADEMIC_SERVICE.languages.map((lang) => (
                <div key={lang.language} className="flex items-baseline justify-between border-b border-[#E2E8F0] pb-1">
                  <dt className="font-medium text-[#0F172A]">{lang.language}</dt>
                  <dd className="text-xs text-[#64748B]">{lang.level}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
