import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

import { Reveal } from '@/components/Reveal';
import { experiences } from '@/pages/main/experience/data/database';

const jobs = experiences.filter((item) => item.group === 'work');
const programs = experiences.filter((item) => item.group === 'program');
const yearLabel = (job) => (job.date.endsWith('Present') ? 'Now' : job.date.match(/\d{4}/)[0]);

export const Experience = () => {
  const [active, setActive] = useState(0);
  const job = jobs[active];

  return (
    <section id="experience" className="section">
      <div className="shell !max-w-7xl">
        <Reveal>
          <h2 className="section-title">Experience</h2>
        </Reveal>

        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
          <div className="top-28 hidden self-start md:sticky md:block">
            <div className="relative h-[9vw] max-h-32 overflow-hidden" aria-hidden="true">
              <AnimatePresence initial={false}>
                <motion.span
                  key={active}
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '-100%' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 font-heading text-[min(9vw,8rem)] font-black leading-none tracking-[-0.05em] text-[var(--accent-primary)]"
                >
                  {yearLabel(job)}
                </motion.span>
              </AnimatePresence>
            </div>
            <p className="mt-4 text-lg font-semibold">{job.company_name}</p>
            <p className="text-[var(--text-tertiary)]">{job.date}</p>
          </div>

          <div className="space-y-20 md:space-y-32 md:pb-24">
            {jobs.map((item, index) => (
              <motion.article
                key={item.company_name}
                onViewportEnter={() => setActive(index)}
                viewport={{ margin: '-45% 0px -45% 0px' }}
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.icon}
                    alt=""
                    loading="lazy"
                    className="h-14 w-14 rounded-2xl bg-white object-contain p-1.5"
                  />
                  <p className="text-sm text-[var(--text-tertiary)]">
                    <span className="md:hidden">
                      {item.date}
                      <br />
                    </span>
                    {item.type_job}
                  </p>
                </div>
                <h3 className="mt-5 text-2xl font-extrabold leading-tight md:text-3xl">
                  {item.title}
                </h3>
                <a
                  href={item.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link mt-2"
                >
                  {item.company_name} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <ul className="mt-6 max-w-[62ch] space-y-3 leading-relaxed text-[var(--text-secondary)]">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>

        <h3 className="mb-6 mt-20 text-2xl font-extrabold md:text-3xl">Programs and bootcamps</h3>
        <div className="grid items-start gap-4 md:grid-cols-2">
          {programs.map((program) => (
            <details
              key={`${program.company_name}-${program.date}`}
              className="group rounded-3xl border border-[var(--glass-border)] bg-[var(--card-bg)] px-6"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-6 marker:content-none [&::-webkit-details-marker]:hidden">
                <span>
                  <strong className="block text-lg">{program.title}</strong>
                  <span className="text-sm text-[var(--text-tertiary)]">
                    {program.company_name}, {program.date}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="text-3xl font-light text-[var(--accent-primary)] transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <ul className="list-disc space-y-2 pb-6 pl-5 leading-relaxed text-[var(--text-secondary)]">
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
};
