import {
  APPOINTMENTS,
  EDUCATION,
  HONOURS,
  SECONDMENTS,
} from '../data/profileData';

export function AppointmentsSection() {
  return (
    <section id="appointments" className="border-t border-[#E2E8F0] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-[#64748B]">03 · Career &amp; Mobility</p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#0F172A] sm:text-4xl">
            Appointments, Secondments &amp; Education
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#334155]">
            Academic leadership, postdoctoral research, and industrial process tomography consulting across Sweden, Finland, Poland, the Netherlands, Germany, Brazil, the United Arab Emirates, and Pakistan.
          </p>
        </div>

        {/* Chronological Appointments Ledger */}
        <div className="mt-12 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
          {APPOINTMENTS.map((item) => (
            <article
              key={`${item.role}-${item.period}`}
              className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-[260px_1fr] lg:gap-10"
            >
              <div>
                <p className="font-mono text-xs font-medium tabular-nums text-[#1B3A5C]">
                  {item.period}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#0F172A]">
                  {item.organization}
                </p>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  {item.location} · {item.employmentType}
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl font-medium text-[#0F172A]">
                  {item.role}
                </h3>
                <p className="mt-1 text-xs text-[#64748B]">{item.department}</p>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#334155]">
                  {item.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#1B3A5C]" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* International Research Secondments Table */}
        <div className="mt-16">
          <h3 className="font-serif text-2xl font-medium text-[#0F172A]">
            International Research Secondments
          </h3>
          <p className="mt-1.5 text-sm text-[#475569]">
            Completed inside the H2020 Marie Skłodowska-Curie TOMOCON network, each resulting in a joint peer-reviewed publication.
          </p>

          <div className="mt-6 overflow-x-auto border-y border-[#E2E8F0]">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0] text-xs text-[#64748B]">
                  <th className="py-3 pr-6 font-medium">Host Institution</th>
                  <th className="py-3 pr-6 font-medium">Location</th>
                  <th className="py-3 pr-6 font-medium">Research Focus</th>
                  <th className="py-3 text-right font-medium">Period</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {SECONDMENTS.map((sec) => (
                  <tr key={sec.host}>
                    <td className="py-3.5 pr-6 font-medium text-[#0F172A]">{sec.host}</td>
                    <td className="py-3.5 pr-6 text-[#475569]">{sec.location}</td>
                    <td className="py-3.5 pr-6 text-[#334155]">{sec.focus}</td>
                    <td className="py-3.5 text-right font-mono text-xs tabular-nums text-[#64748B] whitespace-nowrap">
                      {sec.period}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Education & Honours Two-Column Grid */}
        <div className="mt-16 grid grid-cols-1 gap-12 border-t border-[#E2E8F0] pt-12 lg:grid-cols-2 lg:gap-16">
          {/* Education */}
          <div>
            <h3 className="font-serif text-2xl font-medium text-[#0F172A]">Education</h3>
            <div className="mt-6 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-medium text-[#0F172A]">{edu.degree}</h4>
                    <span className="font-mono text-xs tabular-nums text-[#64748B]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#475569]">{edu.institution}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">{edu.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Honours & Awards */}
          <div>
            <h3 className="font-serif text-2xl font-medium text-[#0F172A]">
              Honours &amp; Awards
            </h3>
            <div className="mt-6 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
              {HONOURS.map((award) => (
                <div key={award.title} className="flex items-baseline justify-between gap-6 py-4">
                  <div>
                    <h4 className="font-medium text-[#0F172A]">{award.title}</h4>
                    <p className="mt-0.5 text-xs text-[#64748B]">{award.issuer}</p>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#64748B] shrink-0">
                    {award.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
