import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { HeroPosterStage } from '../components/HeroPosterStage';
import { ScrollReveal } from '../components/ScrollReveal';
import { TiltPosterCard } from '../components/TiltPosterCard';
import { useStore } from '../context/StoreContext';
import {
  CATEGORIES,
  CATEGORY_COVERS,
  CUSTOMER_REVIEWS,
} from '../data/catalog';

const HERO_SPOTLIGHTS = [
  {
    id: 'pv-supercar-obsidian-gt',
    label: 'Obsidian Apex GT',
    category: 'Supercars',
    imageUrl: '/src/assets/images/poster_supercar_gt_1797512113984.jpg',
  },
  {
    id: 'pv-anime-crescent-ronin',
    label: 'Crescent Ronin',
    category: 'Anime Art',
    imageUrl: '/src/assets/images/poster_anime_ronin_1797512114181.jpg',
  },
  {
    id: 'pv-nature-karakoram',
    label: 'Karakoram Blue Hour',
    category: 'Nature',
    imageUrl: '/src/assets/images/poster_nature_karakoram_1797512116345.jpg',
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Choose',
    description:
      'Pick your artwork across six curated collections and choose A4, A3, or A2.',
  },
  {
    number: '02',
    title: 'Order',
    description:
      'Checkout in seconds with Cash on Delivery — no card or advance payment required.',
  },
  {
    number: '03',
    title: 'We frame it',
    description:
      'Each print is mounted in Gujranwala inside a matte black frame with clear acrylic.',
  },
  {
    number: '04',
    title: 'Delivered to your door',
    description:
      'Corner-protected packaging shipped anywhere in Pakistan for a flat Rs 300 fee.',
  },
];

export function HomePage() {
  const { posters } = useStore();
  const [heroIndex, setHeroIndex] = useState(0);

  const featuredPosters = useMemo(() => {
    const flagged = posters.filter((p) => p.featured);
    return (flagged.length > 0 ? flagged : posters).slice(0, 6);
  }, [posters]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const poster of posters) {
      counts[poster.category] = (counts[poster.category] ?? 0) + 1;
    }
    return counts;
  }, [posters]);

  const activeHero = HERO_SPOTLIGHTS[heroIndex] ?? HERO_SPOTLIGHTS[0];

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-x-clip border-b border-white/[0.06]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 pt-6 pb-10 sm:px-6 md:pt-12 md:pb-18 lg:min-h-[calc(100vh-4rem)] lg:max-h-[840px] lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-12">
          {/* Left editorial copy */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-[#9CA3AF] sm:text-sm">
              Gujranwala, Pakistan <span aria-hidden="true" className="mx-1.5 text-white/25">·</span>{' '}
              Cash on Delivery Nationwide
            </p>
            <h1 className="mt-3 font-display text-[clamp(2rem,8.4vw,4.1rem)] font-extrabold leading-[1.06] tracking-tight text-white sm:mt-4">
              Your Walls Deserve a Vault
            </h1>
            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-[#9CA3AF] sm:mt-5 sm:text-lg">
              Gujranwala-crafted framed posters printed on archival luster stock, sealed in
              matte black frames, and delivered safely across Pakistan. Starting from{' '}
              <span className="font-medium text-white tabular-nums">Rs 1,500</span>.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-8 sm:gap-5">
              <Link
                to="/shop"
                className="vault-btn-glow inline-flex h-11 items-center gap-2.5 rounded-lg bg-[#00B4FF] px-5 text-sm font-semibold text-[#051018] whitespace-nowrap transition-colors duration-150 hover:bg-[#29C2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0F] sm:h-12 sm:px-6"
              >
                Shop Posters
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#categories"
                className="inline-flex h-11 items-center text-sm font-medium text-[#E5E7EB] underline-offset-4 transition-colors hover:text-[#00B4FF] hover:underline whitespace-nowrap sm:h-12"
              >
                Browse categories
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-4 text-xs text-[#9CA3AF] sm:mt-10 sm:gap-x-8 sm:pt-6 sm:text-sm">
              <div>
                <span className="font-display font-semibold text-white">A4 · A3 · A2</span>
                <span className="ml-1.5">Ready to hang</span>
              </div>
              <div>
                <span className="font-display font-semibold text-white tabular-nums">
                  Rs 300
                </span>
                <span className="ml-1.5">Flat delivery nationwide</span>
              </div>
            </div>
          </div>

          {/* Right 3D floating framed poster stage */}
          <div className="flex flex-col items-center lg:col-span-6">
            <HeroPosterStage
              imageUrl={activeHero.imageUrl}
              title={activeHero.label}
              category={activeHero.category}
            />
            <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
              {HERO_SPOTLIGHTS.map((item, idx) => {
                const active = idx === heroIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setHeroIndex(idx)}
                    aria-pressed={active}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B4FF] ${
                      active
                        ? 'bg-[#171722] text-[#00B4FF]'
                        : 'text-[#9CA3AF] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Posters Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <ScrollReveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Featured Editions
              </h2>
              <p className="mt-2 text-sm text-[#9CA3AF] sm:text-base">
                Hand-framed bestsellers ready to anchor your bedroom, desk, or studio wall.
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#00B4FF] whitespace-nowrap transition-colors hover:text-[#5CD0FF]"
            >
              View all {posters.length} posters
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {featuredPosters.map((poster, index) => (
              <TiltPosterCard key={poster.id} poster={poster} eager={index < 3} />
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 3. Category Cards */}
      <section
        id="categories"
        className="border-y border-white/[0.06] bg-[#0D0D14] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Shop by Category
            </h2>
            <p className="mt-2 text-sm text-[#9CA3AF] sm:text-base">
              Six curated series printed to order and fitted into deep matte frames.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
              {CATEGORIES.map((category) => {
                const cover = CATEGORY_COVERS[category];
                const count = categoryCounts[category] ?? 0;
                return (
                  <Link
                    key={category}
                    to={`/shop?category=${encodeURIComponent(category)}`}
                    aria-label={`${category}, ${count} ${count === 1 ? 'edition' : 'editions'}`}
                    className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/[0.08] bg-[#12121A] transition-colors duration-200 hover:border-[#00B4FF]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B4FF]"
                  >
                    <img
                      src={cover.imageUrl}
                      alt={`${category} framed poster collection`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                      <p className="text-xs text-[#CBD5E1] tabular-nums">
                        {count} {count === 1 ? 'edition' : 'editions'}
                      </p>
                      <h3 className="mt-0.5 font-display text-base font-bold text-white transition-colors group-hover:text-[#00B4FF] sm:text-lg">
                        {category}
                      </h3>
                      <p className="mt-1 hidden text-xs text-[#CBD5E1]/85 sm:block">
                        {cover.subtitle}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. How It Works */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <ScrollReveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              How It Works
            </h2>
            <p className="mt-2 text-sm text-[#9CA3AF] sm:text-base">
              Simple Cash on Delivery ordering, verified directly with you on WhatsApp.
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <li key={step.number} className="flex flex-col">
                <span className="font-display text-sm font-bold text-[#00B4FF] tabular-nums">
                  {step.number}.
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </ScrollReveal>
      </section>

      {/* 5. Customer Reviews */}
      <section className="border-t border-white/[0.06] bg-[#0D0D14] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Delivered Across Pakistan
                </h2>
                <p className="mt-2 text-sm text-[#9CA3AF] sm:text-base">
                  Notes from customers hanging PosterVault frames in Lahore, Islamabad, and
                  Karachi.
                </p>
              </div>
              <p className="text-sm text-[#9CA3AF] tabular-nums">
                <span className="font-display font-semibold text-white">5.0 / 5</span>{' '}
                average rating
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {CUSTOMER_REVIEWS.map((review) => (
                <figure
                  key={review.id}
                  className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#12121A] p-6"
                >
                  <div>
                    <div
                      className="flex items-center gap-1 text-[#00B4FF]"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-3.5 w-3.5 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <blockquote className="mt-4 text-sm leading-relaxed text-[#E5E7EB]">
                      “{review.comment}”
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 border-t border-white/[0.06] pt-4 text-xs text-[#9CA3AF]">
                    <span className="font-display font-semibold text-white">
                      {review.name}
                    </span>
                    <span aria-hidden="true" className="mx-2 text-white/25">·</span>
                    <span>{review.city}</span>
                    <span className="mt-1 block text-[#9CA3AF]">
                      Ordered {review.posterTitle} ({review.size})
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
