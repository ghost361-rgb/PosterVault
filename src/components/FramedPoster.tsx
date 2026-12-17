import type { Poster } from '../types/store';
import { PosterArtwork } from './PosterArtwork';

interface FramedPosterProps {
  imageUrl: string;
  title: string;
  category?: string;
  quoteOverlay?: Poster['quoteOverlay'];
  size?: 'sm' | 'md' | 'lg';
  eager?: boolean;
  className?: string;
}

const FRAME_PADDING: Record<'sm' | 'md' | 'lg', { outer: string; mat: string }> = {
  sm: { outer: 'p-[5px]', mat: 'p-[2px]' },
  md: { outer: 'p-[10px] sm:p-[12px]', mat: 'p-[4px]' },
  lg: { outer: 'p-[14px] sm:p-[18px]', mat: 'p-[6px] sm:p-[8px]' },
};

export function FramedPoster({
  imageUrl,
  title,
  category,
  quoteOverlay,
  size = 'md',
  eager = false,
  className = '',
}: FramedPosterProps) {
  const spacing = FRAME_PADDING[size];

  return (
    <div
      className={`vault-frame-outer relative aspect-[3/4] w-full rounded-[3px] ${spacing.outer} ${className}`}
    >
      {/* Inner matte gallery bevel */}
      <div className={`vault-frame-inner relative h-full w-full bg-[#101016] ${spacing.mat}`}>
        <div className="relative h-full w-full overflow-hidden">
          <PosterArtwork
            imageUrl={imageUrl}
            title={title}
            category={category}
            quoteOverlay={quoteOverlay}
            eager={eager}
          />
          {/* Subtle diagonal acrylic sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-black/[0.16]"
          />
        </div>
      </div>
    </div>
  );
}
