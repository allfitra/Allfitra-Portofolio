import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

import { Portrait } from '@/assets/images/ImagesHome';
import { cvLink } from '@/pages/main/contact/data/database';

import { FluidBackdrop } from '../components/FluidBackdrop';
import { KineticName } from '../components/KineticName';
import { homeData } from '../data/database';

const [firstName, lastName] = homeData.name.toUpperCase().split(' ');
const NAME_STYLE =
  'font-heading font-black leading-[0.74] tracking-[-0.045em] text-[19vw] md:text-[min(15.5vw,30svh)]';

export const Hero = () => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const travel = reduceMotion ? 0 : 1;
  const firstX = useTransform(scrollYProgress, [0, 1], ['0%', `${-22 * travel}%`]);
  const lastX = useTransform(scrollYProgress, [0, 1], ['0%', `${22 * travel}%`]);
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', `${14 * travel}%`]);

  return (
    <section
      ref={ref}
      className="relative flex h-[100svh] max-h-[1100px] min-h-[640px] flex-col md:min-h-[520px] overflow-hidden"
    >
      <FluidBackdrop />
      <h1 className="sr-only">
        {homeData.name}, {homeData.title}
      </h1>

      <motion.div style={{ x: firstX }} className="relative pt-28 md:pt-[14svh]">
        <KineticName className={NAME_STYLE}>{firstName}</KineticName>
      </motion.div>

      <motion.img
        src={Portrait}
        width="822"
        height="1300"
        alt="Portrait of Alfitra Fadjri"
        style={{ y: portraitY, x: '-50%' }}
        className="absolute bottom-0 left-1/2 h-[58%] w-auto max-w-none md:h-[72%]"
      />

      <div className="shell relative mt-8 flex flex-1 items-start justify-between gap-6 md:mt-0 md:items-center">
        <p className="max-w-[15rem] text-base font-medium leading-snug md:hidden">Full-stack web apps with React, Node.js and GraphQL.</p>
        <p className="hidden max-w-[17rem] text-lg font-medium leading-snug md:block">
          {homeData.description}
        </p>
        <div className="hidden flex-col items-end gap-3 md:flex">
          <a href="#work" className="pill-btn bg-[var(--text-primary)] text-[var(--bg-primary)]">
            See my work <ArrowDown size={18} aria-hidden="true" />
          </a>
          <a
            href={cvLink}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-btn border border-[var(--text-primary)]"
          >
            Download CV
          </a>
        </div>
      </div>

      <motion.div style={{ x: lastX }} className="relative pb-6 md:pb-[5svh]">
        <KineticName className={`${NAME_STYLE} text-[var(--name-front)]`} phase={2.4}>
          {lastName}
        </KineticName>
      </motion.div>

      <div className="shell relative flex gap-3 pb-8 md:hidden">
        <a
          href="#work"
          className="pill-btn flex-1 !px-3 bg-[var(--text-primary)] text-[var(--bg-primary)]"
        >
          See my work
        </a>
        <a
          href={cvLink}
          target="_blank"
          rel="noopener noreferrer"
          className="pill-btn flex-1 border border-[var(--text-primary)] bg-[var(--bg-primary)] !px-3"
        >
          Download CV
        </a>
      </div>
    </section>
  );
};
