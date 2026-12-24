import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

import { ProjectData } from '@/pages/main/project/data/database';

import { featuredWork, otherWork } from '../data/database';

const allProjects = ProjectData.projects.flatMap((category) => category.projects);
const moreProjects = otherWork
  .map((name) => allProjects.find((project) => project.name === name))
  .filter(Boolean);

export const Work = () => (
  <section id="work" className="section">
    <div className="shell">
      <h2 className="section-title">Selected work</h2>

      <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
        {featuredWork.map((project) => (
          <FeaturedProject key={project.name} project={project} />
        ))}
      </div>

      <h3 className="mb-4 mt-20 text-2xl font-bold">More projects</h3>
      <ul className="border-t border-[var(--glass-border)]">
        {moreProjects.map((project) => (
          <ProjectRow key={project.name} project={project} />
        ))}
      </ul>
    </div>
  </section>
);

const FeaturedProject = ({ project }) => (
  <article>
    <ProjectLink href={project.href} tabIndex={-1} aria-hidden="true" className="group block">
      <div className="aspect-[16/10] overflow-hidden rounded-lg border border-[var(--glass-border)]">
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    </ProjectLink>
    <h3 className="mt-5 text-2xl font-bold">{project.name}</h3>
    <p className="mt-2 leading-relaxed text-[var(--text-secondary)]">{project.description}</p>
    <p className="mt-3 text-sm text-[var(--text-tertiary)]">{project.stack.join(', ')}</p>
    <div className="mt-4 flex gap-6">
      <ProjectLink href={project.href} className="text-link">
        {project.linkLabel}
        <ArrowUpRight size={16} aria-hidden="true" />
      </ProjectLink>
      {project.repo && (
        <ProjectLink href={project.repo} className="text-link">
          Code
          <ArrowUpRight size={16} aria-hidden="true" />
        </ProjectLink>
      )}
    </div>
  </article>
);

const ProjectRow = ({ project }) => (
  <li className="grid gap-x-8 gap-y-1 border-b border-[var(--glass-border)] py-5 md:grid-cols-[1.2fr_2fr_auto]">
    <div>
      <h4 className="font-bold">{project.name}</h4>
      <p className="text-sm text-[var(--text-tertiary)]">
        {Object.values(project.tools)
          .map((tool) => tool.name)
          .join(', ')}
      </p>
    </div>
    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{project.description}</p>
    <div className="flex gap-4 text-sm md:w-28 md:justify-end">
      {project.action.map((action) => (
        <a
          key={action.href}
          href={action.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name}: ${action.label === 'Globe' ? 'demo' : 'code'}`}
          className="text-link self-start"
        >
          {action.label === 'Globe' ? 'Demo' : 'Code'}
        </a>
      ))}
    </div>
  </li>
);

const ProjectLink = ({ href, children, ...props }) =>
  href.startsWith('/') ? (
    <Link to={href} {...props}>
      {children}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
