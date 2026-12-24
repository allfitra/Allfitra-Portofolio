import { Head } from '@/components/Head';

import { Footer } from '../Footer';
import { Navbar } from '../Navbar';

/** `wide` dipakai halaman yang mengatur lebar tiap section sendiri. */
export const MainLayout = ({ title, wide = false, children }) => (
  <div className="flex min-h-screen flex-col overflow-x-clip bg-[var(--bg-primary)] text-[var(--text-primary)]">
    <Head title={title} />
    <Navbar />
    <main className={wide ? 'flex-1' : 'shell flex-1 pb-16 pt-32'}>{children}</main>
    <Footer />
  </div>
);
