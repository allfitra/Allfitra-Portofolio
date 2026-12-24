import { experiences } from '@/pages/main/experience/data/database';

const jobs = experiences.filter((item) => item.group === 'work');
const programs = experiences.filter((item) => item.group === 'program');

export const Experience = () => (
  <section id="experience" className="section">
    <div className="shell">
      <h2 className="section-title">Experience</h2>

      <div className="space-y-14">
        {jobs.map((job) => (
          <article key={job.company_name} className="grid gap-4 md:grid-cols-[220px_1fr] md:gap-10">
            <div className="flex items-center gap-4 self-start md:block">
              <img
                src={job.icon}
                alt=""
                loading="lazy"
                className="h-12 w-12 rounded-md bg-white object-contain p-1"
              />
              <p className="text-sm text-[var(--text-tertiary)] md:mt-3">
                {job.date}
                <br />
                {job.type_job}
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold">{job.title}</h3>
              <a href={job.website} target="_blank" rel="noopener noreferrer" className="text-link mt-1">
                {job.company_name}
              </a>
              <ul className="mt-4 max-w-[65ch] list-disc space-y-2.5 pl-5 leading-relaxed text-[var(--text-secondary)] marker:text-[var(--accent-primary)]">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <h3 className="mb-4 mt-20 text-2xl font-bold">Programs and bootcamps</h3>
      <div className="border-t border-[var(--glass-border)]">
        {programs.map((program) => (
          <details
            key={`${program.company_name}-${program.date}`}
            className="group border-b border-[var(--glass-border)]"
          >
            <summary className="flex cursor-pointer flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 marker:content-none [&::-webkit-details-marker]:hidden">
              <span>
                <span
                  aria-hidden="true"
                  className="mr-3 inline-block text-[var(--accent-primary)] transition-transform group-open:rotate-45"
                >
                  +
                </span>
                <strong>{program.title}</strong>, {program.company_name}
              </span>
              <span className="text-sm text-[var(--text-tertiary)]">{program.date}</span>
            </summary>
            <ul className="max-w-[65ch] list-disc space-y-2 pb-6 pl-11 leading-relaxed text-[var(--text-secondary)]">
              {program.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </div>
  </section>
);
