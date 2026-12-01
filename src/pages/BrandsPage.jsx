import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, SlidersHorizontal, ArrowRight } from 'lucide-react';
import { PARTNER_BRANDS, BRAND_CATEGORIES } from '../data/brands';
import BrandCard from '../components/BrandCard';
import QuickInquiryBanner from '../components/QuickInquiryBanner';
import { usePageMeta } from '../hooks/usePageMeta';

export default function BrandsPage() {
  usePageMeta(
    'Partner Brands Catalog | C.M Traders Nepal — Biratnagar',
    'Explore all 15 partner dermatology and skincare brands distributed by C.M Traders Nepal in Biratnagar and Koshi Province, including Galderma, Curatio, Fixderma, Brinton, and more.'
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Brands');

  const categoryCounts = useMemo(() => {
    const counts = { 'All Brands': PARTNER_BRANDS.length };
    for (const brand of PARTNER_BRANDS) {
      counts[brand.category] = (counts[brand.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredBrands = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PARTNER_BRANDS.filter((brand) => {
      const matchesCategory =
        activeCategory === 'All Brands' || brand.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        brand.name.toLowerCase().includes(q) ||
        brand.category.toLowerCase().includes(q) ||
        brand.focusTag.toLowerCase().includes(q) ||
        brand.description.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, activeCategory]);

  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All Brands');
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-slate-50 bg-clinical-grid border-b border-slate-200/80 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200/80">
                Partner Brand Directory &bull; 15 Brands
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
                Dermatology &amp; Skincare Partner Brands
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Explore our distributed catalog across clinical dermatology, daily skincare, and
                specialty formulations. Select any brand below to submit a wholesale or retail
                availability inquiry.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold shadow-sm transition-colors self-start lg:self-auto shrink-0"
            >
              <span>General Bulk Inquiry</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar + Brand Grid */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Controls */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 mb-10 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Search Input */}
              <div className="relative flex-1 max-w-md">
                <label htmlFor="brand-search" className="sr-only">
                  Search partner brands
                </label>
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="brand-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search brand name or dermatology focus..."
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    aria-label="Clear search query"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500">
                <SlidersHorizontal className="w-4 h-4 text-teal-600" aria-hidden="true" />
                <span>
                  Showing <strong className="text-slate-900">{filteredBrands.length}</strong> of{' '}
                  <strong className="text-slate-900">{PARTNER_BRANDS.length}</strong> partner
                  brands
                </span>
              </div>
            </div>

            {/* Category Tabs */}
            <div
              role="tablist"
              aria-label="Filter brands by category"
              className="flex flex-wrap items-center gap-2 pt-1"
            >
              {BRAND_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-slate-900 text-white shadow-2xs'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-teal-300 hover:text-teal-700'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[11px] ${
                        isActive ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {categoryCounts[category] ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid or Empty State */}
          {filteredBrands.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBrands.map((brand) => (
                <BrandCard key={brand.id} brand={brand} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center space-y-4">
              <h2 className="font-display text-xl font-bold text-slate-900">
                No matching brands found
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                We couldn&apos;t find a partner brand matching &ldquo;{searchQuery}&rdquo; in the{' '}
                <strong>{activeCategory}</strong> category.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors"
              >
                Reset Search &amp; Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <QuickInquiryBanner />
    </>
  );
}
