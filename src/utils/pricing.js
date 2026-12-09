import pricing from "../data/pricing.json";

const formats = new Map();
export function formatMoney(price, currency) {
  const digits = currency === "INR" && Number.isInteger(price) ? 0 : 2;
  const key = currency + digits;
  if (!formats.has(key)) {
    formats.set(key, new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
      style: "currency", currency, minimumFractionDigits: digits, maximumFractionDigits: digits,
      roundingMode: "halfExpand",
    }));
  }
  // Intl accepts decimal strings, keeping half-cent ties on their exact decimal boundary.
  return formats.get(key).format(String(price));
}

export function productOffer(product, currency) {
  const { price, buyUrl, seller } = pricing[product.id][currency];
  const showOriginalOffer = currency === "INR" && price !== null && price === product.priceINR;
  return {
    price, buyUrl, seller,
    priceLabel: price !== null ? formatMoney(price, currency) : buyUrl ? `Check price at ${seller}` : "Price on enquiry",
    buyLabel: buyUrl ? `View on ${seller}` : "Ask for buying options",
    mrpLabel: showOriginalOffer && product.mrp > price ? formatMoney(product.mrp, currency) : null,
    discount: showOriginalOffer ? product.discount : null,
  };
}
