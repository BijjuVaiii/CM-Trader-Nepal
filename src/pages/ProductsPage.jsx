import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  X,
  LayoutGrid,
  List,
  ArrowRight,
  SlidersHorizontal,
  Package,
} from 'lucide-react';
import { PRODUCTS, PRODUCT_CATEGORIES, PRODUCT_BRANDS } from '../data/products';
import ProductCard, { formatMrp } from '../components/ProductCard';
import QuickInquiryBanner from '../components/QuickInquiryBanner';
import { usePageMeta } from '../hooks/usePageMeta';

const PAGE_SIZE = 24;

export default function ProductsPage() {
  usePageMeta(
    'Product Catalog & Price List | C.M Traders Nepal — Biratnagar',
    'Browse the complete C.M Traders Nepal product catalog and MRP price list (170 dermatology, skincare, haircare, and oral care products) available for wholesale and retail inquiry.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const urlBrand = searchParams.get('brand') || 'All Brands';
  const urlCategory = searchParams.get('category') || 'All Categories';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(
    PRODUCT_CATEGORIES.includes(urlCategory) ? urlCategory : 'All Categories'
  );
  const [selectedBrand, setSelectedBrand] = useState(
    PRODUCT_BRANDS.includes(urlBrand) ? urlBrand : 'All Brands'
  );
  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState('grid');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    if (urlBrand && PRODUCT_BRANDS.includes(urlBrand)) {
      setSelectedBrand(urlBrand);
    }
    if (urlCategory && PRODUCT_CATEGORIES.includes(urlCategory)) {
      setSelectedCategory(urlCategory);
    }
  }, [urlBrand, urlCategory]);

  const categoryCounts = useMemo(() => {
    const counts = { 'All Categories': PRODUCTS.length };
    for (const p of PRODUCTS) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'All Categories' && p.category !== selectedCategory) return false;
      if (selectedBrand !== 'All Brands' && p.brand !== selectedBrand) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.rawName.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => (a.mrp ?? Infinity) - (b.mrp ?? Infinity));
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => (b.mrp ?? -1) - (a.mrp ?? -1));
    } else if (sortBy === 'name-asc') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [searchQuery, selectedCategory, selectedBrand, sortBy]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [searchQuery, selectedCategory, selectedBrand, sortBy]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All Categories');
    setSelectedBrand('All Brands');
    setSortBy('default');
    setSearchParams({});
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-slate-50 bg-clinical-grid border-b border-slate-200/80 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200/80">
                Product Price List (FY 2083-84) &bull; {PRODUCTS.length} Products
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
                Complete Product Catalog &amp; MRP Guide
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Search by product name, SKU code, brand, or therapeutic category. Listed prices
                reflect MRP in NPR for informational reference—contact our desk for wholesale rates
                or stock availability.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold shadow-sm transition-colors self-start lg:self-auto shrink-0"
            >
              <span>Request Wholesale Price Sheet</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Catalog Controls & Listing */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Search, Brand, Sort, View Controls */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
              {/* Search */}
              <div className="md:col-span-5 relative">
                <label htmlFor="product-search" className="sr-only">
                  Search products by name or code
                </label>
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="product-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search product name, SKU code (e.g. CE00002), or brand..."
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Brand Filter */}
              <div className="md:col-span-3">
                <label htmlFor="brand-filter" className="sr-only">
                  Filter by brand
                </label>
                <select
                  id="brand-filter"
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                >
                  {PRODUCT_BRANDS.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort */}
              <div className="md:col-span-2">
                <label htmlFor="sort-filter" className="sr-only">
                  Sort products
                </label>
                <select
                  id="sort-filter"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                >
                  <option value="default">Catalog Order</option>
                  <option value="name-asc">Name: A – Z</option>
                  <option value="price-asc">MRP: Low to High</option>
                  <option value="price-desc">MRP: High to Low</option>
                </select>
              </div>

              {/* View Mode Toggle */}
              <div className="md:col-span-2 flex items-center justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`flex-1 md:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-teal-400'
                  }`}
                  aria-pressed={viewMode === 'grid'}
                >
                  <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                  <span>Cards</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('table')}
                  className={`flex-1 md:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                    viewMode === 'table'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-teal-400'
                  }`}
                  aria-pressed={viewMode === 'table'}
                >
                  <List className="w-4 h-4" aria-hidden="true" />
                  <span>Price List</span>
                </button>
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {PRODUCT_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-teal-600 text-white shadow-2xs'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-teal-300 hover:text-teal-700'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                        isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {categoryCounts[category] ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Results summary */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/70 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-teal-600" aria-hidden="true" />
                <span>
                  Showing <strong className="text-slate-900">{visibleProducts.length}</strong> of{' '}
                  <strong className="text-slate-900">{filteredProducts.length}</strong> matching
                  products
                </span>
              </div>
              {(searchQuery || selectedCategory !== 'All Categories' || selectedBrand !== 'All Brands') && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-semibold text-teal-700 hover:text-teal-800"
                >
                  Reset All Filters
                </button>
              )}
            </div>
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center space-y-4">
              <h2 className="font-display text-xl font-bold text-slate-900">
                No matching products found
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Try clearing your search or switching category/brand filters to explore all{' '}
                {PRODUCTS.length} items in our catalog.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors"
              >
                Show All Products
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            /* Grid View */
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-5">
              {visibleProducts.map((product) => (
                <ProductCard key={product.code} product={product} />
              ))}
            </div>
          ) : (
            /* Price List Table View */
            <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-600">
                      <th className="py-3.5 px-4">Product</th>
                      <th className="py-3.5 px-4">SKU Code</th>
                      <th className="py-3.5 px-4">Category</th>
                      <th className="py-3.5 px-4">UOM</th>
                      <th className="py-3.5 px-4 text-right">MRP</th>
                      <th className="py-3.5 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {visibleProducts.map((product) => {
                      const priceLabel = formatMrp(product.mrp);
                      const inquiryParams = new URLSearchParams();
                      inquiryParams.set('product', `${product.name} (${product.code})`);
                      if (product.brand !== 'Partner Range') {
                        inquiryParams.set('brand', product.brand);
                      }
                      return (
                        <tr key={product.code} className="hover:bg-slate-50/70 transition-colors">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-11 h-11 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0 overflow-hidden p-1">
                                {product.image ? (
                                  <img
                                    src={product.image}
                                    alt={product.name}
                                    loading="lazy"
                                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                                  />
                                ) : (
                                  <Package className="w-5 h-5 text-slate-400" aria-hidden="true" />
                                )}
                              </div>
                              <div>
                                <div className="font-semibold text-slate-900">{product.name}</div>
                                {product.brand !== 'Partner Range' && (
                                  <div className="text-xs text-teal-700 font-medium">
                                    {product.brand}
                                  </div>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4 font-mono text-xs text-slate-600">
                            {product.code}
                          </td>
                          <td className="py-3 px-4 text-xs text-slate-600">{product.category}</td>
                          <td className="py-3 px-4 text-xs text-slate-600">{product.uom}</td>
                          <td className="py-3 px-4 text-right font-semibold text-slate-900 whitespace-nowrap">
                            {priceLabel || (
                              <span className="text-xs text-teal-700">Price on Inquiry</span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <Link
                              to={`/contact?${inquiryParams.toString()}`}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-600 text-teal-700 hover:text-white text-xs font-semibold transition-colors"
                            >
                              <span>Inquire</span>
                              <ArrowRight className="w-3 h-3" aria-hidden="true" />
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Pagination / Show More */}
          {hasMore && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-teal-700 text-white text-sm font-semibold transition-colors"
              >
                Load More Products ({filteredProducts.length - visibleCount} remaining)
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filteredProducts.length)}
                className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold transition-colors"
              >
                Show All {filteredProducts.length}
              </button>
            </div>
          )}
        </div>
      </section>

      <QuickInquiryBanner />
    </>
  );
}
