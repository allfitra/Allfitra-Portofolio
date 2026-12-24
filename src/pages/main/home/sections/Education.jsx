import { educations } from '@/pages/main/education/data/database';

export const Education = () => (
  <section id="education" className="section">
    <div className="shell">
      <h2 className="section-title">Education</h2>
      {educations.map((education) => (
        <article key={education.school} className="grid gap-4 md:grid-cols-[220px_1fr] md:gap-10">
          <div className="flex items-center gap-4 self-start md:block">
            <img src={education.icon} alt="" loading="lazy" className="h-14 w-14 object-contain" />
            <p className="text-sm text-[var(--text-tertiary)] md:mt-3">{education.date}</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold">{education.school}</h3>
            <p className="mt-1 text-lg">
              {education.degree}, GPA {education.gpa}
            </p>
            <p className="mt-4 max-w-[60ch] leading-relaxed text-[var(--text-secondary)]">
              Thesis: {education.thesis}
            </p>
          </div>
        </article>
      ))}
    </div>
  </section>
);
