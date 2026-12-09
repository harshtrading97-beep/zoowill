import { useLanguage } from "../../locales/useLanguage";
import draftSource from "../../../docs/PRODUCT_REVIEW_DRAFTS.md?raw";
import { getDemoReviewProfiles } from "../../data/demoReviewProfiles";
import ReviewCard from "./ReviewCard";

const prefix = "- **DEMO** — ";
const sampleRatings = [5, 5, 4, 5, 5, 5];
const draftsByProduct = new Map(
  draftSource.split(/^## #/m).slice(1).map((section) => {
    const [heading, ...lines] = section.split(/\r?\n/);
    const id = Number(heading.split(" · ")[0]);
    const drafts = lines.filter((line) => line.startsWith(prefix)).map((line) => line.slice(prefix.length));
    return [id, drafts];
  })
);

export default function DemoReviews({ productId, children }) {
  const { t } = useLanguage();
  const drafts = draftsByProduct.get(productId) || [];
  if (!drafts.length) return children;

  const profiles = getDemoReviewProfiles(productId);

  return (
    <div className="zw-review-examples">
      <p className="zw-review-disclosure">{t("demoReviews.demoReviewsUseFictionalProfiles")}</p>
      <div className="zw-review-list">
        {drafts.map((text, index) => {
          const { name, src, position } = profiles[index];

          return (
            <ReviewCard
              key={text}
              avatar={(
                <span
                  className="zw-review-avatar-photo"
                  style={{
                    backgroundImage: `url(${src})`,
                    backgroundPosition: position,
                  }}
                />
              )}
              review={{ name, rating: sampleRatings[index], text }}
            />
          );
        })}
      </div>
    </div>
  );
}
