import { useEffect, useState } from 'react';
import { Check, MapPin, MessageCircle, Phone, X } from 'lucide-react';
import { BagCategory, SHOP_INFO, buildWhatsAppUrl } from '../data/catalog';
import { BagVisual } from './BagVisual';

interface CategoryEnquiryModalProps {
  category: BagCategory | null;
  onClose: () => void;
}

const BUDGET_OPTIONS = [
  'Reasonable / Everyday Value',
  'Mid-Range Quality',
  'Premium / Gift Finish',
] as const;

export function CategoryEnquiryModal({ category, onClose }: CategoryEnquiryModalProps) {
  const [selectedStyle, setSelectedStyle] = useState<string>('');
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[0]);
  const [notes, setNotes] = useState<string>('');

  useEffect(() => {
    if (category) {
      setSelectedStyle(category.popularStyles[0] ?? '');
      setBudget(BUDGET_OPTIONS[0]);
      setNotes('');
    }
  }, [category]);

  useEffect(() => {
    if (!category) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [category, onClose]);

  if (!category) return null;

  const whatsappMessage = [
    `Hello Quality Bags (Rajwada, Indore),`,
    `I would like to enquire about: *${category.name}*`,
    selectedStyle ? `Preferred style: ${selectedStyle}` : '',
    `Budget preference: ${budget}`,
    notes.trim() ? `Details: ${notes.trim()}` : '',
    `Please share available options and price range.`,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="category-modal-title"
    >
      <div
        className="max-h-[90vh] w-full overflow-y-auto rounded-t-2xl border border-[#DED8CD] bg-[#FAF9F6] text-[#14171A] shadow-2xl sm:max-w-xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab handle */}
        <div className="flex justify-center pt-3 sm:hidden">
          <div className="h-1.5 w-10 rounded-full bg-[#CFC8BC]" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E3DDD2] bg-[#121518] px-5 py-4 text-[#F7F5F0] sm:px-6">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#D4A857]">
              {category.audience} · {category.priceNote}
            </p>
            <h3
              id="category-modal-title"
              className="mt-1 font-display text-xl font-semibold text-[#F7F5F0] sm:text-2xl"
            >
              {category.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#B5BDC6] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#D4A857]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 p-5 sm:p-6">
          <div className="overflow-hidden rounded-xl border border-[#DFD9CE]">
            <BagVisual
              title={category.name}
              imagePath={category.imagePath}
              svgVariant={category.svgVariant}
              className="aspect-[16/10] w-full"
            />
          </div>

          <p className="text-sm leading-relaxed text-[#3E4348]">{category.description}</p>

          <div>
            <p className="text-xs font-semibold tracking-wide text-[#5B6168]">
              What you get in-store
            </p>
            <ul className="mt-2 space-y-1.5">
              {category.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-[#14171A]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9E712B]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Style Selector */}
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#5B6168]">
              1. Pick a style for your WhatsApp enquiry
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {category.popularStyles.map((style) => {
                const active = selectedStyle === style;
                return (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setSelectedStyle(style)}
                    className={`min-h-[40px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9E712B] ${
                      active
                        ? 'border-[#121518] bg-[#121518] text-[#F7F5F0]'
                        : 'border-[#DFD9CE] bg-white text-[#14171A] hover:border-[#C7BFB1]'
                    }`}
                  >
                    {style}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Budget Selector */}
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#5B6168]">
              2. Preferred range (depends on size &amp; material)
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {BUDGET_OPTIONS.map((option) => {
                const active = budget === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setBudget(option)}
                    className={`min-h-[40px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9E712B] ${
                      active
                        ? 'border-[#9E712B] bg-[#9E712B] text-white'
                        : 'border-[#DFD9CE] bg-white text-[#3E4348] hover:border-[#C7BFB1]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional notes */}
          <div>
            <label
              htmlFor="modal-enquiry-notes"
              className="block text-xs font-semibold tracking-wide text-[#5B6168]"
            >
              3. Optional requirement (size, color, or quantity)
            </label>
            <input
              id="modal-enquiry-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Fits 15.6 inch laptop, dark colour, or 2 pieces"
              className="mt-2 w-full rounded-lg border border-[#CFC8BC] bg-white px-3.5 py-2.5 text-sm text-[#14171A] placeholder:text-[#787F87] focus:border-[#9E712B] focus:outline-none"
            />
          </div>
        </div>

        {/* Footer actions */}
        <div className="sticky bottom-0 flex flex-col gap-2.5 border-t border-[#E3DDD2] bg-white px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#0F5132] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B3D26] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>Send Enquiry on WhatsApp</span>
          </a>
          <div className="flex gap-2">
            <a
              href={SHOP_INFO.phoneHref}
              className="flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#CFC8BC] bg-white px-4 py-2.5 text-sm font-medium text-[#14171A] transition-colors hover:bg-[#F3F1EC] whitespace-nowrap sm:flex-none"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#9E712B]" />
              <span>Call</span>
            </a>
            <a
              href={SHOP_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#CFC8BC] bg-white px-4 py-2.5 text-sm font-medium text-[#14171A] transition-colors hover:bg-[#F3F1EC] whitespace-nowrap sm:flex-none"
            >
              <MapPin className="h-4 w-4 shrink-0 text-[#9E712B]" />
              <span>Directions</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
