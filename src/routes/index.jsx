import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';

import { HomePage } from '@/pages/main/home';
import { NotFoundPage } from '@/pages/not-found';

// Selain beranda, setiap halaman diunduh hanya saat dibuka.
const page = (load, name) => lazy(() => load().then((module) => ({ default: module[name] })));

const AnonymousPage = page(() => import('@/pages/main/anonymous-message'), 'AnonymousPage');
const BasePage = page(() => import('@/pages/second/base'), 'BasePage');
const CupPage = page(() => import('@/pages/second/worldcup'), 'CupPage');
const KnockoutPage = page(() => import('@/pages/second/worldcup/knockout'), 'default');
const CupResultPage = page(() => import('@/pages/second/worldcup/result'), 'CupResultPage');
const CupAdminPage = page(() => import('@/pages/second/worldcup/admin'), 'WorldCupAdminPage');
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
        <Route path="/world-cup" element={<CupPage />} />
        <Route path="/world-cup-knockout" element={<KnockoutPage />} />
        <Route path="/world-cup-table" element={<CupResultPage />} />
        <Route path="/finance/invest" element={<InvestPage />} />

        {/* Perlu login */}
        <Route path="/world-cup-admin" element={<CupAdminPage />} />
        <Route path="/230701" element={<MessagesListPage />} />
        <Route path="/balanjo" element={<FinancialReport />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  </>
);

const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash, key]);

  return null;
};
