import { lazy, Suspense } from "react";
import { MessageSquareText, Star } from "lucide-react";
import { getProductRating, getReviews, getReviewSummary } from "../../data/reviews";
import ReviewCard, { ReviewScore } from "./ReviewCard";

const DemoReviews = lazy(() => import("./DemoReviews"));

export function ProductRating({ productId }) {
  const { averageRating, count, source } = getProductRating(productId);
  if (!count || !averageRating) return null;

  return (
    <span className="zw-product-rating">
      <Star size={13} fill="currentColor" aria-hidden="true" />
      <strong>{averageRating.toFixed(1)}<span className="sr-only"> out of 5</span></strong>
      <span>({count} {source})</span>
    </span>
  );
}

export default function ProductReviews({ product }) {
  const reviews = getReviews(product.id);
  const summary = getReviewSummary(product.id);

  return (
    <section className="zw-pm-info-card zw-reviews" aria-labelledby="product-reviews">
      <header className="zw-reviews-heading">
        <h2 id="product-reviews" className="zw-product-section-heading">Customer reviews</h2>
        {reviews.length > 0 && (
          <span className="zw-review-count">{reviews.length} {reviews.length === 1 ? "review" : "reviews"}</span>
        )}
      </header>
      {reviews.length ? (
        <>
          {summary.count > 0 && (
            <div className="zw-reviews-summary">
              <ReviewScore rating={summary.averageRating} />
              <span>From {summary.count} {summary.count === 1 ? "rating" : "ratings"}</span>
            </div>
          )}
          <div className="zw-review-list">
            {reviews.map((review, index) => (
              <ReviewCard key={review.id ?? index} review={review} />
            ))}
          </div>
        </>
      ) : (
        <Suspense fallback={<p role="status">Loading review examples…</p>}>
          <DemoReviews productId={product.id}>
            <div className="zw-review-empty">
              <span className="zw-review-empty-icon"><MessageSquareText size={21} strokeWidth={1.7} aria-hidden="true" /></span>
              <p>No customer reviews yet.</p>
            </div>
          </DemoReviews>
        </Suspense>
      )}
    </section>
  );
}
