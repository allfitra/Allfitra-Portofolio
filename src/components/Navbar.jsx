import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle, MoonIcon, SunIcon } from 'lucide-react';

import afLogo from '@/assets/Content/logo.webp';
import { useTheme } from '@/utils/themeContext';

const navigation = [
  { name: 'Work', id: 'work' },
  { name: 'Experience', id: 'experience' },
  { name: 'About', id: 'education' },
  { name: 'Contact', id: 'contact' },
];

const sectionAtCenter = () => {
  const middle = window.innerHeight / 2;
  const current = [...document.querySelectorAll('main section')].find((section) => {
    const { top, bottom } = section.getBoundingClientRect();
    return top <= middle && bottom > middle;
  });
  return current?.id ?? '';
};

const useActiveSection = (pathname) => {
  const [active, setActive] = useState('');
  const jumpTarget = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const current = sectionAtCenter();
      // Selama menuju bagian yang diklik, abaikan bagian yang hanya dilewati.
      if (jumpTarget.current !== null && jumpTarget.current !== current) return;
      jumpTarget.current = null;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const cancelJump = () => {
      jumpTarget.current = null;
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', cancelJump, { passive: true });
    window.addEventListener('touchmove', cancelJump, { passive: true });
    window.addEventListener('keydown', cancelJump);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', cancelJump);
      window.removeEventListener('touchmove', cancelJump);
      window.removeEventListener('keydown', cancelJump);
    };
  }, [pathname]);

  const jumpTo = (id) => {
    jumpTarget.current = id;
    setActive(id);
  };

  return { active, jumpTo };
};

export const Navbar = () => {
  const { theme, changeTheme } = useTheme();
  const { pathname } = useLocation();
  const { active, jumpTo } = useActiveSection(pathname);
  const isDark = theme === 'dark';

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 md:top-5">
      <nav
        aria-label="Main"
        className="pointer-events-auto flex h-14 items-center rounded-full border border-[var(--glass-border)] bg-[var(--bg-primary)] px-2 shadow-lg"
      >
        <Link
          to="/"
          onClick={() => jumpTo('')}
          aria-label="Alfitra Fadjri, home" className="shrink-0 px-1.5 sm:px-2">
          <img src={afLogo} alt="" width="34" height="34" className="h-[34px] w-[34px] object-contain" />
        </Link>
        {navigation.map((item) => (
          <Link
            key={item.id}
            to={{ pathname: '/', hash: `#${item.id}` }}
            onClick={() => jumpTo(item.id)}
            aria-current={active === item.id ? 'location' : undefined}
            className={`relative rounded-full px-2 py-2 text-[13px] font-semibold transition-colors sm:px-4 sm:text-[15px] ${
              active === item.id
                ? 'text-[var(--accent-on)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {active === item.id && (
              <motion.span
                layoutId="nav-active"
                className="absolute inset-0 rounded-full bg-[var(--accent-primary)]"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative">{item.name}</span>
          </Link>
        ))}
        <button
          type="button"
          onClick={changeTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          className="grid h-10 w-9 place-items-center rounded-full text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] sm:w-10"
        >
          {isDark ? <SunIcon size={18} /> : <MoonIcon size={18} />}
        </button>
      </nav>

      {active !== 'message' && pathname !== '/send-message' && (
        <Link
          to={{ pathname: '/', hash: '#message' }}
          onClick={() => jumpTo('message')}
          aria-label="Kirim pesan anonim"
          title="Kirim pesan anonim"
          className={`pointer-events-auto fixed bottom-5 right-5 grid h-14 w-14 place-items-center rounded-full bg-[var(--coral)] text-[#081311] shadow-xl transition-transform hover:-rotate-12 hover:scale-110 md:bottom-8 md:right-8 ${
            pathname === '/' && !active ? 'max-md:hidden' : ''
          }`}
        >
          <MessageCircle aria-hidden="true" />
        </Link>
      )}
    </header>
  );
};
