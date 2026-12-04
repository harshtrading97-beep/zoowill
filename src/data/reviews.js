// ZoOwill Equestrian — Product-Specific Verified Reviews
// Keyed strictly by numeric product ID so reviews belong solely to their target product.

/**
 * Schema for each per-product review entry:
 * {
 *   id: "rev-75-1",                // optional unique string identifier
 *   name: "Arjun Rathore",         // reviewer full name
 *   rating: 5,                     // integer 1..5
 *   date: "14 Nov 2026",           // formatted review date
 *   text: "Balanced deep seat...", // review comment text
 *   location: "Jaipur, Rajasthan", // optional buyer city/state
 *   verified: true,                // renders "Verified Buyer" badge only when strictly true
 * }
 *
 * Example (keep commented until real verified reviews are provided by the client):
 *
 * export const PRODUCT_REVIEWS = {
 *   75: [
 *     {
 *       id: "rev-75-1",
 *       name: "Arjun Rathore",
 *       rating: 5,
 *       date: "14 Nov 2026",
 *       text: "Solid deep leather seat with clean stitching and steady balance during polo practice.",
 *       location: "Jaipur, Rajasthan",
 *       verified: true,
 *     },
 *   ],
 * };
 */
export const PRODUCT_REVIEWS = {
  // Real verified customer reviews can be added here keyed by numeric product ID (e.g. `75: [...]`).
};

/**
 * Returns verified written reviews strictly for the given numeric product ID, or [].
 */
export function getReviews(productId) {
  const numericId = Number(productId);
  if (!Number.isFinite(numericId)) return [];
  const entries = PRODUCT_REVIEWS[numericId];
  return Array.isArray(entries) ? [...entries] : [];
}

/**
 * Computes written review summary for a specific product ID.
 */
export function getReviewSummary(productId) {
  const reviews = getReviews(productId);
  if (reviews.length === 0) {
    return { count: 0, averageRating: null, verifiedCount: 0 };
  }
  const sum = reviews.reduce((acc, r) => acc + (Number(r.rating) || 0), 0);
  const verifiedCount = reviews.filter((r) => r.verified === true).length;
  return {
    count: reviews.length,
    averageRating: (sum / reviews.length).toFixed(1),
    verifiedCount,
  };
}
