import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

import { Reveal } from '@/components/Reveal';
import { ProjectData } from '@/pages/main/project/data/database';

import { featuredWork, otherWork } from '../data/database';

const allProjects = ProjectData.projects.flatMap((category) => category.projects);
const moreProjects = otherWork
  .map((name) => allProjects.find((project) => project.name === name))
  .filter(Boolean);

export const Work = () => (
  <section id="work" className="section">
    <div className="shell !max-w-7xl">
      <Reveal>
        <h2 className="section-title">
          Things I’ve
          <br />
          shipped
        </h2>
      </Reveal>

      <div>
        {featuredWork.map((project, index) => (
          <StackedProject key={project.name} project={project} index={index} />
        ))}
      </div>

      <h3 className="mb-6 mt-20 text-2xl font-extrabold md:text-3xl">And a few more</h3>
      <ul>
        {moreProjects.map((project) => (
          <ProjectRow key={project.name} project={project} />
        ))}
      </ul>
    </div>
  </section>
);

/** Setiap kartu menempel di atas layar, lalu mengecil saat kartu berikutnya menutupinya. */
const StackedProject = ({ project, index }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 0.9]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduceMotion ? '0%' : '-6%']);

  return (
    <div ref={ref} className="mb-6 md:sticky" style={{ top: `${88 + index * 14}px` }}>
      <motion.article
        style={{ scale, backgroundColor: project.color, transformOrigin: 'top center' }}
        className="grid overflow-hidden rounded-[32px] text-white md:h-[min(74svh,620px)] md:grid-cols-[1fr_1.35fr]"
      >
        <div className="flex flex-col p-7 md:p-10">
          <h3 className="text-3xl font-black leading-none sm:text-4xl lg:text-5xl">
            {project.name}
          </h3>
          <p className="mt-4 max-w-md leading-relaxed">{project.description}</p>
          <p className="mt-3 text-sm font-medium">{project.stack.join(', ')}</p>
          <div className="mt-8 flex flex-wrap gap-3 md:mt-auto">
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.name}`}
              className="pill-btn bg-white text-[#081311]"
            >
              {project.linkLabel} <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} source code`}
              className="pill-btn border border-white"
            >
              Code
            </a>
          </div>
        </div>
        <div className="relative min-h-[230px] md:min-h-0">
          <motion.img
            src={project.image}
            alt={`${project.name} home page`}
            loading="lazy"
            style={{ y: imageY }}
            className="absolute left-7 top-2 h-[calc(100%+1rem)] w-[calc(100%-1.75rem)] rounded-tl-2xl object-cover object-left-top shadow-2xl md:left-0 md:top-14 md:h-full md:w-full"
          />
        </div>
      </motion.article>
    </div>
  );
};

const ProjectRow = ({ project }) => {
  const [main] = project.action.slice(-1);
  return (
    <li className="border-t border-[var(--glass-border)] last:border-b">
      <a
        href={main.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group grid gap-x-8 gap-y-1 rounded-2xl py-6 transition-all duration-300 hover:bg-[var(--marker)] hover:px-6 hover:text-[#081311] focus-visible:px-6 md:grid-cols-[1fr_1.3fr_auto] md:items-center"
      >
        <span className="font-heading text-lg font-extrabold md:text-xl">{project.name}</span>
        <span className="text-sm leading-relaxed text-[var(--text-secondary)] transition-colors group-hover:text-[#081311]">
          {project.description}
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="hidden transition-transform duration-300 group-hover:rotate-45 md:block"
        />
      </a>
    </li>
  );
};
