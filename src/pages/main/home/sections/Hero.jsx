import { Portrait } from '@/assets/images/ImagesHome';
import { cvLink } from '@/pages/main/contact/data/database';
import { experiences } from '@/pages/main/experience/data/database';

import { homeData } from '../data/database';

const jobs = experiences.filter((item) => item.group === 'work');

export const Hero = () => (
  <section className="shell grid items-end gap-12 pb-16 pt-28 md:grid-cols-[1.25fr_1fr] md:pb-24 md:pt-36">
    <div className="fade-in-up">
      <h1 className="text-6xl font-extrabold leading-[0.92] sm:text-7xl lg:text-8xl">
        {homeData.name}
      </h1>
      <p className="mt-5 font-heading text-2xl font-semibold text-[var(--accent-primary)] md:text-3xl">
        {homeData.title}
      </p>
      <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-[var(--text-secondary)]">
        {homeData.description}
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#work" className="premium-btn">
          See my work
        </a>
        <a href={cvLink} target="_blank" rel="noopener noreferrer" className="quiet-btn">
          Download CV
        </a>
      </div>

      <ul className="mt-12 max-w-[34rem] border-t border-[var(--glass-border)]">
        {jobs.map((job, index) => (
          <li
            key={job.company_name}
            className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-[var(--glass-border)] py-3"
          >
            <span className="font-semibold">
              {index === 0 && (
                <span
                  aria-hidden="true"
                  className="mr-2.5 inline-block h-2.5 w-2.5 rounded-full bg-[var(--marker)]"
                />
              )}
              {job.company_name}
            </span>
            <span className="text-sm text-[var(--text-tertiary)]">{job.date}</span>
          </li>
        ))}
      </ul>
    </div>

    <div className="relative mx-auto w-full max-w-sm md:max-w-none">
      <div className="absolute inset-x-0 bottom-0 top-[16%] rounded-t-full bg-[var(--stage)]" />
      <img
        src={Portrait}
        width="390"
        height="479"
        alt="Portrait of Alfitra Fadjri"
        className="relative mx-auto block w-[86%]"
      />
    </div>
  </section>
);
