import { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { COMPANY_INFO, buildProductWhatsAppUrl } from '../data/company';
import ProductCard, { formatMrp } from '../components/ProductCard';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ProductDetailPage() {
  const { code } = useParams();
  const decodedCode = code ? decodeURIComponent(code) : '';

  const product = useMemo(
    () =>
      PRODUCTS.find(
        (p) => p.code.toLowerCase() === decodedCode.toLowerCase()
      ),
    [decodedCode]
  );

  const [imgFailed, setImgFailed] = useState(false);
  const [orderType, setOrderType] = useState('Retail Purchase');
  const [quantityNote, setQuantityNote] = useState('');

  usePageMeta(
    product
      ? `${product.name} (${product.code}) | C.M Traders Nepal`
      : 'Product Not Found | C.M Traders Nepal',
    product
      ? `View details and reference MRP for ${product.name} (${product.code}) from C.M Traders Nepal in Biratnagar. Purchase or inquire directly via WhatsApp.`
      : 'Browse the C.M Traders Nepal dermatology and skincare product catalog.'
  );

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategory = PRODUCTS.filter(
      (p) => p.code !== product.code && p.category === product.category
    );
    const withImagesFirst = [
      ...sameCategory.filter((p) => p.image),
      ...sameCategory.filter((p) => !p.image),
    ];
    return withImagesFirst.slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <section className="py-20 bg-slate-50 min-h-[60vh] flex items-center">
        <div className="max-w-xl mx-auto px-4 text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-center justify-center mx-auto text-slate-400">
            <Package className="w-8 h-8" aria-hidden="true" />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Product Not Found
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            We couldn&apos;t find a product matching SKU &ldquo;{decodedCode}&rdquo; in our current
            catalog.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Product Catalog</span>
          </Link>
        </div>
      </section>
    );
  }

  const priceLabel = formatMrp(product.mrp);
  const showImage = Boolean(product.image) && !imgFailed;
  const whatsappUrl = buildProductWhatsAppUrl(product, {
    orderType,
    quantity: quantityNote,
  });

  return (
    <>
      {/* Breadcrumb Bar */}
      <div className="bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-slate-500">
            <Link to="/" className="hover:text-teal-700 transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/products" className="hover:text-teal-700 transition-colors">
              Products
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-slate-900 truncate max-w-[180px] sm:max-w-xs">
              {product.name}
            </span>
          </nav>

          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Catalog</span>
          </Link>
        </div>
      </div>

      {/* Product Detail Main Card */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Product Image Stage */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-10 aspect-square flex items-center justify-center relative overflow-hidden shadow-2xs">
                <span className="absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-lg text-xs font-mono font-semibold bg-white text-slate-700 border border-slate-200 shadow-2xs">
                  SKU: {product.code}
                </span>

                {showImage ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    onError={() => setImgFailed(true)}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center px-6">
                    <div className="w-20 h-20 rounded-3xl bg-white border border-slate-200 shadow-2xs flex items-center justify-center text-teal-700 mb-3">
                      <Package className="w-10 h-10" aria-hidden="true" />
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {product.category}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Product packaging verified at dispatch
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Product Specifications & Direct WhatsApp Purchase */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    to={`/products?category=${encodeURIComponent(product.category)}`}
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-800 border border-sky-200/70 hover:bg-sky-100 transition-colors"
                  >
                    {product.category}
                  </Link>
                  {product.brand !== 'Partner Range' && (
                    <Link
                      to={`/products?brand=${encodeURIComponent(product.brand)}`}
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-200/70 hover:bg-teal-100 transition-colors"
                    >
                      Brand: {product.brand}
                    </Link>
                  )}
                </div>

                <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight">
                  {product.name}
                </h1>

                {product.rawName && product.rawName.toLowerCase() !== product.name.toLowerCase() && (
                  <p className="text-xs text-slate-500 font-mono">
                    Catalog Entry: {product.rawName}
                  </p>
                )}
              </div>

              {/* Price & Unit Box */}
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Reference MRP
                  </span>
                  {priceLabel ? (
                    <span className="block font-display text-3xl font-extrabold text-teal-700 mt-1">
                      {priceLabel}
                    </span>
                  ) : (
                    <span className="inline-flex items-center mt-1.5 px-3 py-1 rounded-lg text-sm font-bold bg-teal-50 text-teal-800 border border-teal-200">
                      Price on Inquiry
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-3 text-xs sm:text-sm">
                  <div className="rounded-xl bg-white border border-slate-200 px-4 py-2.5">
                    <span className="block text-[11px] text-slate-500">SKU Code</span>
                    <span className="font-mono font-bold text-slate-900">{product.code}</span>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 px-4 py-2.5">
                    <span className="block text-[11px] text-slate-500">Unit (UOM)</span>
                    <span className="font-semibold text-slate-900 inline-flex items-center gap-1">
                      <Tag className="w-3.5 h-3.5 text-teal-600" aria-hidden="true" />
                      {product.uom || 'PCS'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Order Preference Selector for WhatsApp Redirect */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
                <div className="space-y-2">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Select Order Type
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {['Retail Purchase', 'Wholesale / Bulk Order'].map((type) => {
                      const active = orderType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setOrderType(type)}
                          aria-pressed={active}
                          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border text-left transition-colors ${
                            active
                              ? 'bg-teal-50 border-teal-600 text-teal-800'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quantity-note"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    Quantity or Delivery Location (Optional)
                  </label>
                  <input
                    id="quantity-note"
                    type="text"
                    value={quantityNote}
                    onChange={(e) => setQuantityNote(e.target.value)}
                    placeholder="e.g., 2 units — Biratnagar, or 20 packs for clinic..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                {/* Primary Direct WhatsApp Purchase CTA */}
                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm sm:text-base shadow-sm transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    <span>Purchase on WhatsApp</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-sm transition-colors"
                  >
                    <Phone className="w-4 h-4 text-teal-700" aria-hidden="true" />
                    <span>{COMPANY_INFO.phoneCompact}</span>
                  </a>
                </div>
              </div>

              {/* Distribution Assurances */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-600">
                <div className="flex items-start gap-2 rounded-xl bg-slate-50 border border-slate-200/70 p-3.5">
                  <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Authentic dermatology sourcing guaranteed</span>
                </div>
                <div className="flex items-start gap-2 rounded-xl bg-slate-50 border border-slate-200/70 p-3.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Available for clinics, pharmacies &amp; retail</span>
                </div>
                <div className="flex items-start gap-2 rounded-xl bg-slate-50 border border-slate-200/70 p-3.5">
                  <MapPin className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Dispatched from {COMPANY_INFO.shortAddress}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                  Same Category
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
                  More in {product.category}
                </h2>
              </div>
              <Link
                to={`/products?category=${encodeURIComponent(product.category)}`}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-teal-700 hover:text-teal-800 shrink-0"
              >
                <span>View All</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.code} product={rel} compact />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
