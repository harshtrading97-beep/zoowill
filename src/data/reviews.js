// ZoOwill Equestrian — Product-Specific Verified Reviews
// Keyed strictly by product ID so mismatched templated reviews never appear on unrelated products.

export const PRODUCT_REVIEWS = {
  // Add verified, product-specific reviews keyed by numeric product ID when supplied by the client.
};

/**
 * Returns verified written reviews for a specific product ID, or [] when none exist yet.
 */
export function getReviews(productId) {
  return PRODUCT_REVIEWS[Number(productId)] || [];
}
