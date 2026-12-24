import { MainLayout } from '@/components/Layouts';
import { MessagePanel } from '@/components/MessagePanel';

import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Work } from './sections/Work';

export const HomePage = () => (
  <MainLayout wide>
    <Hero />
    <Work />
    <Experience />
    <About />
    <MessagePanel />
    <Contact />
  </MainLayout>
);
