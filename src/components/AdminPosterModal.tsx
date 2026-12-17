import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { PosterInput } from '../context/StoreContext';
import { CATEGORIES } from '../data/catalog';
import type { Poster, PosterCategory } from '../types/store';
import { DEFAULT_POSTER_PRICES } from '../utils/commerce';

interface AdminPosterModalProps {
  initial?: Poster | null;
  onClose: () => void;
  onSave: (input: PosterInput) => Promise<void>;
}

const IMAGE_PRESETS = [
  { label: 'Obsidian Apex GT (Photo)', value: '/src/assets/images/poster_supercar_gt_1797512113984.jpg' },
  { label: 'Stormwatch Vigilante (Photo)', value: '/src/assets/images/poster_superhero_vigilante_1797512114107.jpg' },
  { label: 'Crescent Ronin (Photo)', value: '/src/assets/images/poster_anime_ronin_1797512114181.jpg' },
  { label: 'Under the Floodlights (Photo)', value: '/src/assets/images/poster_sports_stadium_1797512115031.jpg' },
  { label: 'Discipline Monolith (Photo)', value: '/src/assets/images/poster_quotes_monolith_1797512114972.jpg' },
  { label: 'Karakoram Blue Hour (Photo)', value: '/src/assets/images/poster_nature_karakoram_1797512116345.jpg' },
  { label: 'V12 Blueprint (Vector)', value: 'art://v12-blueprint' },
  { label: 'K2 Contour (Vector)', value: 'art://k2-contour' },
];

export function AdminPosterModal({ initial, onClose, onSave }: AdminPosterModalProps) {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [category, setCategory] = useState<PosterCategory>(initial?.category ?? 'Supercars');
  const [imageUrl, setImageUrl] = useState(
    initial?.imageUrl ?? '/src/assets/images/poster_nature_karakoram_1797512116345.jpg',
  );
  const [description, setDescription] = useState(initial?.description ?? '');
  const [priceA4, setPriceA4] = useState(String(initial?.prices.A4 ?? DEFAULT_POSTER_PRICES.A4));
  const [priceA3, setPriceA3] = useState(String(initial?.prices.A3 ?? DEFAULT_POSTER_PRICES.A3));
  const [priceA2, setPriceA2] = useState(String(initial?.prices.A2 ?? DEFAULT_POSTER_PRICES.A2));
  const [featured, setFeatured] = useState(initial?.featured ?? false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 2) {
      setError('Please enter a poster title.');
      return;
    }
    if (!imageUrl.trim()) {
      setError('Please enter an image URL or choose a studio preset.');
      return;
    }
    const a4 = Number(priceA4);
    const a3 = Number(priceA3);
    const a2 = Number(priceA2);
    if (!Number.isFinite(a4) || a4 <= 0 || !Number.isFinite(a3) || a3 <= 0 || !Number.isFinite(a2) || a2 <= 0) {
      setError('All size prices must be positive numbers.');
      return;
    }

    setError('');
    setSaving(true);
    try {
      await onSave({
        id: initial?.id,
        title: title.trim(),
        category,
        imageUrl: imageUrl.trim(),
        description:
          description.trim() ||
          'Printed on archival luster paper and framed in matte black in Gujranwala.',
        prices: { A4: a4, A3: a3, A2: a2 },
        featured,
      });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="poster-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/[0.1] bg-[#12121A] p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
          <h2 id="poster-modal-title" className="font-display text-lg font-bold text-white">
            {initial ? 'Edit Poster' : 'Add New Poster'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#9CA3AF] transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {error ? (
            <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
              {error}
            </p>
          ) : null}

          <div>
            <label htmlFor="admin-poster-title" className="block text-xs font-medium text-[#E5E7EB]">
              Title
            </label>
            <input
              id="admin-poster-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Lahore Dusk"
              className="mt-1.5 h-10 w-full rounded-lg border border-white/[0.12] bg-[#0A0A0F] px-3 text-sm text-white placeholder:text-[#6B7280] focus:border-[#00B4FF] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="admin-poster-category" className="block text-xs font-medium text-[#E5E7EB]">
                Category
              </label>
              <select
                id="admin-poster-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as PosterCategory)}
                className="mt-1.5 h-10 w-full rounded-lg border border-white/[0.12] bg-[#0A0A0F] px-3 text-sm text-white focus:border-[#00B4FF] focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="admin-poster-preset" className="block text-xs font-medium text-[#E5E7EB]">
                Quick Artwork Preset
              </label>
              <select
                id="admin-poster-preset"
                value={IMAGE_PRESETS.some((p) => p.value === imageUrl) ? imageUrl : ''}
                onChange={(e) => {
                  if (e.target.value) setImageUrl(e.target.value);
                }}
                className="mt-1.5 h-10 w-full rounded-lg border border-white/[0.12] bg-[#0A0A0F] px-3 text-sm text-white focus:border-[#00B4FF] focus:outline-none"
              >
                <option value="">Custom URL below</option>
                {IMAGE_PRESETS.map((preset) => (
                  <option key={preset.value} value={preset.value}>
                    {preset.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="admin-poster-image" className="block text-xs font-medium text-[#E5E7EB]">
              Image URL
            </label>
            <input
              id="admin-poster-image"
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://... or /src/assets/images/..."
              className="mt-1.5 h-10 w-full rounded-lg border border-white/[0.12] bg-[#0A0A0F] px-3 text-sm text-white placeholder:text-[#6B7280] focus:border-[#00B4FF] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="admin-poster-desc" className="block text-xs font-medium text-[#E5E7EB]">
              Description
            </label>
            <textarea
              id="admin-poster-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the artwork, finish, and mood..."
              className="mt-1.5 w-full rounded-lg border border-white/[0.12] bg-[#0A0A0F] px-3 py-2 text-sm text-white placeholder:text-[#6B7280] focus:border-[#00B4FF] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label htmlFor="admin-price-a4" className="block text-xs font-medium text-[#E5E7EB]">
                A4 Price (Rs)
              </label>
              <input
                id="admin-price-a4"
                type="number"
                min={1}
                value={priceA4}
                onChange={(e) => setPriceA4(e.target.value)}
                className="mt-1.5 h-10 w-full rounded-lg border border-white/[0.12] bg-[#0A0A0F] px-3 text-sm text-white tabular-nums focus:border-[#00B4FF] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="admin-price-a3" className="block text-xs font-medium text-[#E5E7EB]">
                A3 Price (Rs)
              </label>
              <input
                id="admin-price-a3"
                type="number"
                min={1}
                value={priceA3}
                onChange={(e) => setPriceA3(e.target.value)}
                className="mt-1.5 h-10 w-full rounded-lg border border-white/[0.12] bg-[#0A0A0F] px-3 text-sm text-white tabular-nums focus:border-[#00B4FF] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="admin-price-a2" className="block text-xs font-medium text-[#E5E7EB]">
                A2 Price (Rs)
              </label>
              <input
                id="admin-price-a2"
                type="number"
                min={1}
                value={priceA2}
                onChange={(e) => setPriceA2(e.target.value)}
                className="mt-1.5 h-10 w-full rounded-lg border border-white/[0.12] bg-[#0A0A0F] px-3 text-sm text-white tabular-nums focus:border-[#00B4FF] focus:outline-none"
              />
            </div>
          </div>

          <label className="flex items-center gap-2.5 pt-1 text-sm text-[#E5E7EB]">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="h-4 w-4 rounded border-white/25 bg-[#0A0A0F] accent-[#00B4FF]"
            />
            Feature on the Home page
          </label>

          <div className="flex items-center justify-end gap-3 border-t border-white/[0.08] pt-5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 items-center rounded-lg border border-white/[0.12] px-4 text-sm font-medium text-[#D1D5DB] transition-colors hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex h-10 items-center rounded-lg bg-[#00B4FF] px-5 text-sm font-semibold text-[#051018] transition-colors hover:bg-[#29C2FF] disabled:opacity-60"
            >
              {saving ? 'Saving...' : initial ? 'Save Changes' : 'Create Poster'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
