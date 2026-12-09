import { useLanguage } from "../../locales/useLanguage";
import { ArrowUpRight, BadgeCheck, Star } from "lucide-react";
import "./ReviewCard.css";

const starPositions = [0, 1, 2, 3, 4];
const reviewDateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "UTC" });

export function ReviewScore({ rating }) {
  const { t } = useLanguage();
  const score = Number(rating);
  if (!(score >= 1 && score <= 5)) return null;

  return (
    <span className="zw-review-score">
      <span className="zw-review-stars" aria-hidden="true">
        {starPositions.map((position) => {
          const fill = Math.min(1, Math.max(0, score - position));
          return (
            <span className="zw-review-star" key={position}>
              <Star size={14} />
              <span style={{ width: `${fill * 100}%` }}>
                <Star size={14} fill="currentColor" />
              </span>
            </span>
          );
        })}
      </span>
      <strong>{score.toFixed(1)}<span className="sr-only">{t("reviewCard.outOf5")}</span></strong>
    </span>
  );
}

function ReviewPhotos({ photos }) {
  const { t } = useLanguage();
  if (!photos?.length) return null;

  return (
    <ul className="zw-review-photos" aria-label={t("reviewCard.customerPhotos")}>
      {photos.map(({ src, alt }) => (
        <li key={src}>
          <a href={src} target="_blank" rel="noopener noreferrer" aria-label={t("reviewCard.openPhoto", { photo: alt })}>
            <img
              src={src}
              alt={alt}
              width="160"
              height="160"
              loading="lazy"
              decoding="async"
              onError={(event) => {
                const item = event.currentTarget.closest("li");
                item.hidden = true;
                const gallery = item.parentElement;
                gallery.hidden = !gallery.querySelector("li:not([hidden])");
              }}
            />
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function ReviewCard({ review, avatar }) {
  const { t } = useLanguage();
  const name = review.name?.trim() || "Customer";
  const initials = name.split(/\s+/).slice(0, 2).map((word) => Array.from(word)[0]).join("").toUpperCase();
  const date = review.date && new Date(review.date);
  const dateLabel = date && Number.isFinite(date.getTime()) ? reviewDateFormat.format(date) : review.date;

  return (
    <article className="zw-review">
      <header className="zw-review-meta">
        <span className="zw-review-avatar" aria-hidden="true">
          {initials}
          {avatar}
        </span>
        <div className="zw-review-author">
          <strong>{name}</strong>
          {review.date && <time dateTime={review.date}>{dateLabel}</time>}
        </div>
        <ReviewScore rating={review.rating} />
      </header>
      <div className="zw-review-content">
        {review.title && <h3>{review.title}</h3>}
        <p>{review.text}</p>
        <ReviewPhotos photos={review.photos} />
        {review.verified === true && (
          <span className="zw-review-verified">
            <BadgeCheck size={14} aria-hidden="true" />{t("reviewCard.verifiedPurchase")}</span>
        )}
      </div>
    </article>
  );
}
