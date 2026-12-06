// Authorized written feedback keyed by product ID. Each record can include
// id, name, title, text, rating (1–5), date (ISO), and verified (boolean).
// photos is an optional array of { src, alt } for approved customer photos.
export const PRODUCT_REVIEWS = {};

// Confirmed counts and averages from external storefronts, keyed by product ID.
// Each entry includes { averageRating, count, source } with a customer-facing source name.
// Legacy catalogue ratings stay in products.js for client reconciliation.
export const PRODUCT_RATING_AGGREGATES = {};

export function getReviews(productId) {
  return PRODUCT_REVIEWS[productId] || [];
}

export function getReviewSummary(productId) {
  const ratings = getReviews(productId)
    .map((review) => Number(review.rating))
    .filter((rating) => Number.isInteger(rating) && rating >= 1 && rating <= 5);
  return {
    count: ratings.length,
    averageRating: ratings.length
      ? ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length
      : null,
    source: "customer reviews",
  };
}

export function getProductRating(productId) {
  return PRODUCT_RATING_AGGREGATES[productId] || getReviewSummary(productId);
}
