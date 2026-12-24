import { lazy, Suspense, useEffect, useRef } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';

import { HomePage } from '@/pages/main/home';
import { NotFoundPage } from '@/pages/not-found';

// Selain beranda, setiap halaman diunduh hanya saat dibuka.
const page = (load, name) => lazy(() => load().then((module) => ({ default: module[name] })));

const AnonymousPage = page(() => import('@/pages/main/anonymous-message'), 'AnonymousPage');
const BasePage = page(() => import('@/pages/second/base'), 'BasePage');
const MessagesListPage = page(() => import('@/pages/silent/messages-list'), 'MessagesListPage');
const FinancialReport = page(() => import('@/pages/silent/financial-report'), 'FinancialReport');
const InvestPage = page(() => import('@/pages/finance/invest'), 'InvestPage');

export const AppRoutes = () => (
  <>
    <ScrollManager />
    <Suspense fallback={<div className="min-h-screen bg-[var(--bg-primary)]" />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/send-message" element={<AnonymousPage />} />

        {/* Alamat lama, sekarang menjadi bagian dari beranda */}
        <Route path="/project" element={<Navigate to="/#work" replace />} />
        <Route path="/experience" element={<Navigate to="/#experience" replace />} />
        <Route path="/education" element={<Navigate to="/#education" replace />} />
        <Route path="/contact" element={<Navigate to="/#contact" replace />} />

        <Route path="/world/home" element={<BasePage />} />
        <Route path="/finance/invest" element={<InvestPage />} />

        {/* Perlu login */}
        <Route path="/230701" element={<MessagesListPage />} />
        <Route path="/balanjo" element={<FinancialReport />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  </>
);

const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  const lastPathname = useRef(pathname);

  useEffect(() => {
    // Halaman baru langsung mulai dari atas. Di halaman yang sama, naik dengan halus.
    const isSamePage = lastPathname.current === pathname;
    lastPathname.current = pathname;
    if (!hash) {
      window.scrollTo({ top: 0, behavior: isSamePage ? 'auto' : 'instant' });
      return undefined;
    }

    const scrollToSection = (behavior) =>
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior });
    if (document.readyState === 'complete') {
      scrollToSection('auto');
      return undefined;
    }

    // Dibuka langsung lewat link: tinggi halaman masih berubah sampai font selesai dimuat.
    let cancelled = false;
    const settle = async () => {
      await document.fonts.ready;
      if (!cancelled) scrollToSection('instant');
    };
    scrollToSection('instant');
    window.addEventListener('load', settle, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener('load', settle);
    };
  }, [pathname, hash, key]);

  return null;
};
