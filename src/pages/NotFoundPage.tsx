import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <p className="font-display text-sm font-semibold text-[#00B4FF] tabular-nums">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-white">Page not found</h1>
      <p className="mt-3 text-sm text-[#9CA3AF]">
        The page you are looking for does not exist in the PosterVault showroom.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex h-11 items-center gap-2 rounded-lg bg-[#00B4FF] px-5 text-sm font-semibold text-[#051018] transition-colors hover:bg-[#29C2FF]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Return Home
      </Link>
    </div>
  );
}
