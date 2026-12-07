import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  X,
} from 'lucide-react';
import {
  BAG_CATEGORIES,
  BagCategory,
  BagFilterGroup,
  FILTER_TABS,
  SHOP_INFO,
  buildWhatsAppUrl,
} from './data/catalog';
import { BagVisual } from './components/BagVisual';
import { CategoryEnquiryModal } from './components/CategoryEnquiryModal';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<BagFilterGroup>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<BagCategory | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);

  // Quick WhatsApp enquiry form state
  const [customerName, setCustomerName] = useState('');
  const [enquiryCategory, setEnquiryCategory] = useState(BAG_CATEGORIES[0].name);
  const [enquiryNote, setEnquiryNote] = useState('');

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return BAG_CATEGORIES.filter((item) => {
      const matchesTab = activeFilter === 'all' || item.filterGroup === activeFilter;
      if (!matchesTab) return false;
      if (!query) return true;
      const haystack = [
        item.name,
        item.audience,
        item.tagline,
        item.description,
        ...item.popularStyles,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [activeFilter, searchQuery]);

  const isDefaultUnfiltered = activeFilter === 'all' && searchQuery.trim() === '';

  const generalWhatsAppUrl = buildWhatsAppUrl(
    'Hello Quality Bags (Rajwada, Indore)! I would like to know more about your bag collection and prices.'
  );

  const quickEnquiryWhatsAppUrl = useMemo(() => {
    const lines = [
      'Hello Quality Bags (Rajwada, Indore),',
      customerName.trim() ? `My name is ${customerName.trim()}.` : '',
      `I am looking for: *${enquiryCategory}*`,
      enquiryNote.trim() ? `Requirement: ${enquiryNote.trim()}` : '',
      'Please share options, prices, or let me know when I can visit the shop.',
    ]
      .filter(Boolean)
      .join('\n');

    return buildWhatsAppUrl(lines);
  }, [customerName, enquiryCategory, enquiryNote]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SHOP_INFO.address);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
    }
  };

  const renderProductCard = (category: BagCategory, layout: 'wide' | 'standard' | 'specialty') => {
    const quickWhatsApp = buildWhatsAppUrl(
      `Hello Quality Bags! I want to enquire about *${category.name}*. Please share available designs and prices.`
    );

    if (layout === 'specialty') {
      return (
        <article
          key={category.id}
          className="group flex flex-col overflow-hidden rounded-2xl border border-[#DFD9CE] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C7BFB1] hover:shadow-lg sm:flex-row"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory(category)}
            className="w-full shrink-0 text-left sm:w-[44%] focus-visible:outline-2 focus-visible:outline-[#9E712B]"
            aria-label={`View ${category.name} details`}
          >
            <BagVisual
              title={category.name}
              imagePath={category.imagePath}
              svgVariant={category.svgVariant}
              className="aspect-[4/3] h-full w-full"
            />
          </button>

          <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
            <div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#6B655D]">
                <span>{category.audience}</span>
                <span aria-hidden="true">·</span>
                <span>{category.priceNote}</span>
              </div>
              <h3 className="mt-1.5 text-lg font-semibold text-[#14171A]">{category.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#454A50]">{category.tagline}</p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#EEEAE2] pt-3.5">
              <button
                type="button"
                onClick={() => setSelectedCategory(category)}
                className="min-h-[42px] rounded-lg border border-[#CFC8BC] bg-white px-4 py-2 text-xs font-semibold text-[#14171A] transition-colors hover:bg-[#F3F1EC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9E712B]"
              >
                Styles &amp; Details
              </button>
              <a
                href={quickWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#0F5132] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B3D26] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0F5132]"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </article>
      );
    }

    return (
      <article
        key={category.id}
        className="group flex flex-col overflow-hidden rounded-2xl border border-[#DFD9CE] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C7BFB1] hover:shadow-lg"
      >
        <button
          type="button"
          onClick={() => setSelectedCategory(category)}
          className="w-full text-left focus-visible:outline-2 focus-visible:outline-[#9E712B]"
          aria-label={`View ${category.name} details`}
        >
          <BagVisual
            title={category.name}
            imagePath={category.imagePath}
            svgVariant={category.svgVariant}
            className="aspect-[4/3] w-full"
          />
        </button>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#6B655D]">
              <span>{category.audience}</span>
              <span aria-hidden="true">·</span>
              <span>{category.priceNote}</span>
            </div>
            <h3 className="mt-1.5 text-lg font-semibold text-[#14171A]">{category.name}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#454A50]">{category.tagline}</p>
          </div>

          <div className="mt-5 flex items-center justify-between gap-2.5 border-t border-[#EEEAE2] pt-4">
            <button
              type="button"
              onClick={() => setSelectedCategory(category)}
              className="min-h-[42px] rounded-lg border border-[#CFC8BC] bg-white px-3.5 py-2 text-xs font-semibold text-[#14171A] transition-colors hover:bg-[#F3F1EC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9E712B]"
            >
              Styles &amp; Details
            </button>
            <a
              href={quickWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#0F5132] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B3D26] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0F5132]"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" />
              <span>Enquire</span>
            </a>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="min-h-screen bg-[#F3F1EC] pb-20 text-[#14171A] md:pb-0">
      {/* Top Bar Contract: 3 zones separated by gap-8 on Deep Obsidian Header */}
      <header className="border-b border-[#252A30] bg-[#121518] text-[#F7F5F0]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          <a
            href="#top"
            className="font-display text-xl font-bold tracking-[0.12em] text-[#F7F5F0] uppercase whitespace-nowrap shrink-0 sm:text-2xl"
          >
            QUALITY BAGS
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 text-sm font-medium text-[#C5CBD3] md:flex"
          >
            <a
              href="#collections"
              className="transition-colors hover:text-[#F7F5F0] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Collections
            </a>
            <a
              href="#why-us"
              className="transition-colors hover:text-[#F7F5F0] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Our Promise
            </a>
            <a
              href="#visit-store"
              className="transition-colors hover:text-[#F7F5F0] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Visit Store
            </a>
            <a
              href="#enquire"
              className="transition-colors hover:text-[#F7F5F0] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Enquire
            </a>
          </nav>

          <a
            href={generalWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#147A4B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0F613B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A857]"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* Section 1: Deep Obsidian & Brushed Brass Storefront Hero */}
        <section className="border-b border-[#252A30] bg-[#121518] text-[#F7F5F0]">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-xs font-medium tracking-wide text-[#D4A857] sm:text-sm">
                  11+ Years in Business · 54, Veer Savarkar Market, Rajwada, Indore
                </p>

                <h1
                  className="mt-3 font-display font-bold tracking-[0.1em] text-[#F7F5F0] uppercase"
                  style={{
                    fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)',
                    lineHeight: 1.08,
                  }}
                >
                  QUALITY BAGS
                </h1>

                <p
                  className="mt-2 font-display text-xl font-medium text-[#D4A857] sm:text-2xl"
                  style={{ textWrap: 'balance' }}
                >
                  All Kinds of Bags Under One Roof.
                </p>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#C4CBD4]">
                  From everyday school and college backpacks to office laptop bags, ladies&apos;
                  handbags, gym duffels, and family luggage — honest Rajwada pricing with zero
                  compromise on quality.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={generalWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#147A4B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0F613B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A857]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                  <a
                    href={SHOP_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#343B44] bg-[#1A1F24] px-5 py-3 text-sm font-semibold text-[#F7F5F0] transition-colors hover:border-[#D4A857] hover:bg-[#22282F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4A857]"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-[#D4A857]" />
                    <span>Get Shop Directions</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full overflow-hidden rounded-2xl border border-[#2B3139] bg-[#1B2026]">
                  <img
                    src={SHOP_INFO.heroImage}
                    alt="Curated collection of handbags, laptop bags, backpacks, and luggage at Quality Bags Rajwada Indore"
                    referrerPolicy="no-referrer"
                    className="aspect-[16/10] w-full object-cover lg:aspect-auto lg:h-full"
                  />
                </div>
              </div>
            </div>

            {/* 4-Column Trust Strip below Hero Split */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#252A30] pt-8 lg:grid-cols-4 lg:gap-8">
              <div>
                <p className="font-display text-2xl font-semibold tabular-nums text-[#D4A857]">
                  11+ Years
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#B5BDC6] sm:text-sm">
                  Trusted shop in Rajwada, Indore
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold tabular-nums text-[#F7F5F0]">
                  7 Categories
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#B5BDC6] sm:text-sm">
                  Every everyday, work, school &amp; travel bag
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#F7F5F0]">
                  Built to Last
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#B5BDC6] sm:text-sm">
                  Sturdy zippers, fabrics &amp; reinforced stitching
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#F7F5F0]">
                  Fair Prices
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#B5BDC6] sm:text-sm">
                  Reasonable rates tailored to each product
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Warm Stone Product Collections */}
        <section id="collections" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <h2
                className="font-display text-2xl font-semibold tracking-tight text-[#14171A] sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                Explore Our Bag Collections
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#454A50] sm:text-base">
                Tap any category to explore popular styles or ask for latest designs and prices on
                WhatsApp. Prices depend on product size, material, and model.
              </p>
            </div>

            {/* Search input */}
            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B655D]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search laptop, school, sling..."
                aria-label="Search bag categories"
                className="min-h-[44px] w-full rounded-lg border border-[#CFC8BC] bg-white pr-9 pl-10 text-sm text-[#14171A] placeholder:text-[#787F87] focus:border-[#9E712B] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-[#6B655D] hover:text-[#14171A]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            className="mt-6 flex items-center gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Filter bag categories"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[42px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9E712B] sm:text-sm ${
                    isActive
                      ? 'bg-[#121518] text-[#F7F5F0]'
                      : 'border border-[#DFD9CE] bg-white text-[#454A50] hover:border-[#C7BFB1] hover:text-[#14171A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          {filteredCategories.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-[#DFD9CE] bg-white p-8 text-center">
              <p className="text-base font-semibold text-[#14171A]">
                No bag categories matched &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="mt-1.5 text-sm text-[#6B655D]">
                Try clearing your search or ask us directly on WhatsApp — we carry many more models
                in our Rajwada store.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveFilter('all');
                  }}
                  className="min-h-[44px] rounded-lg border border-[#CFC8BC] bg-white px-4 py-2 text-sm font-medium text-[#14171A] hover:bg-[#F3F1EC]"
                >
                  Show All Categories
                </button>
                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F5132] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0B3D26]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          ) : isDefaultUnfiltered ? (
            <div className="mt-8 space-y-6">
              {/* Row 1: 2 Wide Primary Categories */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {filteredCategories
                  .filter((c) => c.featuredLayout === 'wide')
                  .map((c) => renderProductCard(c, 'wide'))}
              </div>

              {/* Row 2: 3 Standard Photo Categories */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {filteredCategories
                  .filter((c) => c.featuredLayout === 'standard')
                  .map((c) => renderProductCard(c, 'standard'))}
              </div>

              {/* Row 3: 2 Active & Everyday Carry Specialty Cards */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {filteredCategories
                  .filter((c) => c.featuredLayout === 'specialty')
                  .map((c) => renderProductCard(c, 'specialty'))}
              </div>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredCategories.map((c) => renderProductCard(c, 'standard'))}
            </div>
          )}
        </section>

        {/* Section 3: Deep Obsidian Craft & Quality Promise Band */}
        <section id="why-us" className="border-y border-[#252A30] bg-[#121518] text-[#F7F5F0]">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#D4A857]">
                Trusted Across Indore
              </p>
              <h2
                className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F7F5F0] sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                11 Years of Honest Quality in Rajwada
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#C4CBD4] sm:text-base">
                Customers return to Quality Bags because we never cut corners on the parts that
                matter most — zippers, straps, lining, and stitching.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-[#262C33] bg-[#181C21] p-6">
                <p className="text-xs font-semibold tracking-wide text-[#D4A857]">01</p>
                <h3 className="mt-2 text-lg font-semibold text-[#F7F5F0]">
                  No Compromise on Quality
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8C0C9]">
                  Every bag on our shelves is checked for smooth zippers, reinforced handle seams,
                  and reliable everyday durability before it reaches you.
                </p>
              </div>

              <div className="rounded-2xl border border-[#262C33] bg-[#181C21] p-6">
                <p className="text-xs font-semibold tracking-wide text-[#D4A857]">02</p>
                <h3 className="mt-2 text-lg font-semibold text-[#F7F5F0]">
                  For Everyone Under One Roof
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8C0C9]">
                  Whether you are shopping for a child&apos;s school bag, a sleek laptop briefcase,
                  ladies&apos; handbags, or wedding travel luggage — find it all in one visit.
                </p>
              </div>

              <div className="rounded-2xl border border-[#262C33] bg-[#181C21] p-6">
                <p className="text-xs font-semibold tracking-wide text-[#D4A857]">03</p>
                <h3 className="mt-2 text-lg font-semibold text-[#F7F5F0]">
                  Reasonable Market Pricing
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8C0C9]">
                  Honest Veer Savarkar Market pricing across budget, mid-range, and premium lines,
                  so you get lasting value for every rupee spent.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Visit Our Shop & Quick WhatsApp Enquiry */}
        <section id="visit-store" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Store Location Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#DFD9CE] bg-white p-6 sm:p-8 lg:col-span-6">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#9E712B]">
                  Visit Quality Bags
                </p>
                <h2
                  className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#14171A] sm:text-3xl"
                  style={{ textWrap: 'balance' }}
                >
                  Shop in Person at Rajwada, Indore
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#454A50]">
                  Feel the fabric, test the zippers, and compare sizes side by side at our shop in
                  Veer Savarkar Market.
                </p>

                <div className="mt-6 space-y-4 border-t border-[#EEEAE2] pt-6">
                  <div>
                    <p className="text-xs font-semibold text-[#6B655D]">Shop Address</p>
                    <p className="mt-1 text-base font-medium text-[#14171A]">
                      {SHOP_INFO.address}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#6B655D]">Phone &amp; WhatsApp</p>
                    <a
                      href={SHOP_INFO.phoneHref}
                      className="mt-1 inline-block text-base font-semibold tabular-nums text-[#14171A] hover:text-[#0F5132]"
                    >
                      {SHOP_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={SHOP_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#121518] px-5 py-2.5 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#242A30] whitespace-nowrap shrink-0"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-[#D4A857]" />
                  <span>Open in Google Maps</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#CFC8BC] bg-white px-4 py-2.5 text-sm font-medium text-[#14171A] transition-colors hover:bg-[#F3F1EC] whitespace-nowrap shrink-0"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="h-4 w-4 shrink-0 text-[#0F5132]" />
                      <span>Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0 text-[#6B655D]" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
                <a
                  href={SHOP_INFO.phoneHref}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#CFC8BC] bg-white px-4 py-2.5 text-sm font-medium text-[#14171A] transition-colors hover:bg-[#F3F1EC] whitespace-nowrap shrink-0"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#9E712B]" />
                  <span>Call Shop</span>
                </a>
              </div>
            </div>

            {/* Right: Custom WhatsApp Enquiry Form */}
            <div
              id="enquire"
              className="rounded-2xl border border-[#DFD9CE] bg-white p-6 sm:p-8 lg:col-span-6"
            >
              <p className="text-xs font-semibold tracking-wide text-[#0F5132]">
                Instant WhatsApp Enquiry
              </p>
              <h2
                className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#14171A] sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                Ask for Designs &amp; Prices
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#454A50]">
                Tell us what bag you need and we&apos;ll send photos, price options, and store
                availability directly on WhatsApp.
              </p>

              <form onSubmit={(e) => e.preventDefault()} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-xs font-semibold text-[#5B6168]"
                  >
                    Your Name (optional)
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#CFC8BC] bg-white px-3.5 py-2.5 text-sm text-[#14171A] placeholder:text-[#787F87] focus:border-[#9E712B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bag-category-select"
                    className="block text-xs font-semibold text-[#5B6168]"
                  >
                    Bag Category
                  </label>
                  <select
                    id="bag-category-select"
                    value={enquiryCategory}
                    onChange={(e) => setEnquiryCategory(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#CFC8BC] bg-white px-3.5 py-2.5 text-sm text-[#14171A] focus:border-[#9E712B] focus:outline-none"
                  >
                    {BAG_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                    <option value="Multiple Categories / Family Shopping">
                      Multiple Categories / Family Shopping
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-details"
                    className="block text-xs font-semibold text-[#5B6168]"
                  >
                    Specific Requirement (optional)
                  </label>
                  <textarea
                    id="enquiry-details"
                    rows={3}
                    value={enquiryNote}
                    onChange={(e) => setEnquiryNote(e.target.value)}
                    placeholder="e.g. Looking for a 15.6 inch laptop bag or medium cabin trolley"
                    className="mt-1.5 w-full rounded-lg border border-[#CFC8BC] bg-white px-3.5 py-2.5 text-sm text-[#14171A] placeholder:text-[#787F87] focus:border-[#9E712B] focus:outline-none"
                  />
                </div>

                <a
                  href={quickEnquiryWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#0F5132] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B3D26] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Send Enquiry on WhatsApp</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </a>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Deep Obsidian Footer */}
      <footer className="border-t border-[#252A30] bg-[#121518] text-[#B5BDC6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="font-display text-lg font-bold tracking-[0.12em] text-[#F7F5F0] uppercase">
              QUALITY BAGS
            </p>
            <p className="mt-0.5 text-xs">{SHOP_INFO.address}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
            <a href={SHOP_INFO.phoneHref} className="tabular-nums hover:text-[#F7F5F0]">
              {SHOP_INFO.phoneDisplay}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={SHOP_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F7F5F0]"
            >
              Google Maps
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#D4A857] hover:underline"
            >
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Action Bar (h-14 = 56px, well within 15% mobile sticky cap) */}
      <div className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#252A30] bg-[#121518]/95 backdrop-blur-md md:hidden">
        <div className="grid h-14 grid-cols-3 divide-x divide-[#252A30]">
          <a
            href={SHOP_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#F7F5F0] active:bg-[#1E2329] whitespace-nowrap"
          >
            <MapPin className="h-4 w-4 shrink-0 text-[#D4A857]" />
            <span>Visit Shop</span>
          </a>
          <a
            href={SHOP_INFO.phoneHref}
            className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#F7F5F0] active:bg-[#1E2329] whitespace-nowrap"
          >
            <Phone className="h-4 w-4 shrink-0 text-[#D4A857]" />
            <span>Call Now</span>
          </a>
          <a
            href={generalWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 bg-[#147A4B] text-xs font-semibold text-white active:bg-[#0F613B] whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Category Details & Style Enquiry Modal / Sheet */}
      <CategoryEnquiryModal
        category={selectedCategory}
        onClose={() => setSelectedCategory(null)}
      />
    </div>
  );
}
