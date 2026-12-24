import { Link } from 'react-router-dom';
import { MoonIcon, SunIcon } from 'lucide-react';

import afLogo from '@/assets/Content/logo.webp';
import { useTheme } from '@/utils/themeContext';

const navigation = [
  { name: 'Work', hash: '#work' },
  { name: 'Experience', hash: '#experience' },
  { name: 'Education', hash: '#education' },
  { name: 'Contact', hash: '#contact' },
];

export const Navbar = () => {
  const { theme, changeTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--glass-border)] bg-[var(--bg-primary)]">
      <nav aria-label="Main" className="shell flex h-16 items-center justify-between gap-3">
        <Link to="/" aria-label="Alfitra Fadjri, home" className="shrink-0">
          <img src={afLogo} alt="" width="40" height="40" className="h-10 w-10 object-contain" />
        </Link>

        <div className="flex items-center gap-0.5 text-[13px] font-medium sm:gap-2 sm:text-[15px]">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={{ pathname: '/', hash: item.hash }}
              className="rounded-md px-2 py-2 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] sm:px-3"
            >
              {item.name}
            </Link>
          ))}
          <button
            type="button"
            onClick={changeTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="ml-1 rounded-md p-2 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            {isDark ? <SunIcon size={19} /> : <MoonIcon size={19} />}
          </button>
        </div>
      </nav>
    </header>
  );
};
