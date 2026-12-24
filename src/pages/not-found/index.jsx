import { Link } from 'react-router-dom';

import { MainLayout } from '@/components/Layouts';

export const NotFoundPage = () => (
  <MainLayout title="Page not found">
    <div className="flex min-h-[60vh] flex-col items-start justify-center">
      <h1 className="text-5xl font-bold md:text-7xl">Page not found</h1>
      <p className="mt-4 max-w-md text-lg text-[var(--text-secondary)]">
        This address doesn’t exist, or the page has moved.
      </p>
      <Link to="/" className="premium-btn mt-8">
        Back to home
      </Link>
    </div>
  </MainLayout>
);
