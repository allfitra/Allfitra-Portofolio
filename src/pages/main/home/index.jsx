import { MainLayout } from '@/components/Layouts';

import { Contact } from './sections/Contact';
import { Education } from './sections/Education';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Work } from './sections/Work';

export const HomePage = () => (
  <MainLayout wide>
    <Hero />
    <Work />
    <Experience />
    <Education />
    <Contact />
  </MainLayout>
);
