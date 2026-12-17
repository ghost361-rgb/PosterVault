import { useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Poster } from '../types/store';
import { formatPkr, getStartingPrice } from '../utils/commerce';
import { FramedPoster } from './FramedPoster';

interface TiltPosterCardProps {
  poster: Poster;
  eager?: boolean;
}

export function TiltPosterCard({ poster, eager = false }: TiltPosterCardProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const reducedMotionRef = useRef<boolean | null>(null);

  const isReducedMotion = () => {
    if (reducedMotionRef.current === null && typeof window !== 'undefined') {
      reducedMotionRef.current = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
    }
    return Boolean(reducedMotionRef.current);
  };

  const applyTilt = useCallback((clientX: number, clientY: number, el: HTMLElement) => {
    if (isReducedMotion() || !frameRef.current) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const px = (clientX - rect.left) / rect.width;
    const py = (clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 14;
    const rotateX = (0.5 - py) * 12;

    frameRef.current.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '1';
      sheenRef.current.style.background = `radial-gradient(circle at ${(px * 100).toFixed(0)}% ${(py * 100).toFixed(0)}%, rgba(0, 180, 255, 0.16), transparent 58%)`;
    }
  }, []);

  const resetTilt = useCallback(() => {
    if (frameRef.current) {
      frameRef.current.style.transform =
        'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0';
    }
  }, []);

  const startingPrice = getStartingPrice(poster);

  return (
    <Link
      to={`/product/${poster.id}`}
      onPointerMove={(e) => {
        if (e.pointerType === 'mouse') {
          applyTilt(e.clientX, e.clientY, e.currentTarget);
        }
      }}
      onPointerLeave={resetTilt}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (touch) {
          applyTilt(touch.clientX, touch.clientY, e.currentTarget);
        }
      }}
      onTouchEnd={resetTilt}
      onTouchCancel={resetTilt}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#12121A] p-4 transition-colors duration-200 hover:border-[#00B4FF]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B4FF] sm:p-5"
    >
      {/* Subtle interactive cursor sheen */}
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
      />

      {/* Framed poster preview with 3D tilt */}
      <div className="relative flex items-center justify-center rounded-lg bg-gradient-to-b from-[#1A1B27] via-[#101119] to-[#0A0A10] px-5 py-6 sm:px-7 sm:py-8">
        <div
          ref={frameRef}
          className="w-full transition-transform duration-200 ease-out will-change-transform"
        >
          <FramedPoster
            imageUrl={poster.imageUrl}
            title={poster.title}
            category={poster.category}
            quoteOverlay={poster.quoteOverlay}
            size="md"
            eager={eager}
          />
        </div>
      </div>

      {/* Uniform unboxed metadata */}
      <div className="relative mt-4 flex flex-1 flex-col justify-between gap-2">
        <div>
          <p className="text-xs font-medium tracking-wide text-[#9CA3AF]">
            {poster.category}
          </p>
          <h3 className="mt-1 font-display text-base font-semibold leading-snug text-white transition-colors duration-150 group-hover:text-[#00B4FF]">
            {poster.title}
          </h3>
        </div>
        <div className="mt-1 flex items-center justify-between gap-2 pt-2 text-sm border-t border-white/[0.06]">
          <span className="font-medium text-white tabular-nums">
            From {formatPkr(startingPrice)}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#9CA3AF] transition-colors duration-150 group-hover:text-white whitespace-nowrap shrink-0">
            View
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
