export const COMPANY_INFO = {
  name: 'C.M Traders Nepal',
  tagline: 'Wholesale & Retail Dermatology & Skincare Distribution',
  city: 'Biratnagar',
  province: 'Koshi Province',
  country: 'Nepal',
  shortAddress: 'Hospital Chowk - Biratnagar, Nepal',
  fullAddress: 'Hospital Chowk - Biratnagar, Koshi Province, Nepal',
  phoneDisplay: '+977 980-2020009',
  phoneCompact: '980-2020009',
  phoneHref: 'tel:+9779802020009',
  whatsappDigits: '9802020009',
  whatsappHref: 'https://wa.me/9779802020009',
  email: 'cmtradersnepal@gmail.com',
  emailHref: 'mailto:cmtradersnepal@gmail.com',
  registrationStatus: 'Registered Wholesale & Retail Distribution Firm',
  businessHours: [
    { days: 'Sunday – Friday', hours: '9:30 AM – 6:30 PM' },
    { days: 'Saturday', hours: 'Closed (Urgent Clinic Inquiries by Appointment)' },
  ],
};

export function buildProductWhatsAppUrl(product, { orderType = 'Retail / General', quantity = '' } = {}) {
  const mrpText =
    product.mrp !== null && product.mrp !== undefined && product.mrp !== ''
      ? `Rs. ${Number(product.mrp).toLocaleString('en-IN')}`
      : 'Price on Inquiry';

  const lines = [
    `Hello ${COMPANY_INFO.name}, I would like to purchase / inquire about:`,
    `Product: ${product.name}`,
    `SKU Code: ${product.code}`,
    `Unit: ${product.uom || 'PCS'}`,
    `Reference MRP: ${mrpText}`,
    `Order Type: ${orderType}`,
  ];

  if (quantity && quantity.trim()) {
    lines.push(`Quantity / Note: ${quantity.trim()}`);
  }

  return `${COMPANY_INFO.whatsappHref}?text=${encodeURIComponent(lines.join('\n'))}`;
}
