import { useLocation } from 'react-router-dom';

import { Head } from '@/components/Head';

import { Footer } from '../Footer';
import { SecondNavbar } from '../SecondNavbar';

const PAGES_WITHOUT_FOOTER = ['/balanjo'];

export const SecondLayout = ({ title, children }) => {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Head title={title} />
      <SecondNavbar />
      <main className="shell fade-in-up flex-1 pb-10 pt-32">{children}</main>
      {!PAGES_WITHOUT_FOOTER.includes(pathname) && <Footer />}
    </div>
  );
};
