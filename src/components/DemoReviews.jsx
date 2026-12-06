import draftSource from "../../docs/PRODUCT_REVIEW_DRAFTS.md?raw";
import ReviewCard from "./ReviewCard";

const prefix = "- **DEMO** — ";
const sampleRatings = [5, 5, 4, 5, 5];
const draftsByProduct = new Map(
  draftSource.split(/^## #/m).slice(1).map((section) => {
    const [heading, ...lines] = section.split(/\r?\n/);
    const id = Number(heading.split(" · ")[0]);
    const drafts = lines.filter((line) => line.startsWith(prefix)).map((line) => line.slice(prefix.length));
    return [id, drafts];
  })
);

export default function DemoReviews({ productId, children }) {
  const drafts = draftsByProduct.get(productId) || [];
  if (!drafts.length) return children;

  return (
    <div className="zw-review-examples">
      <p className="zw-review-disclosure">Fictional examples with illustrative star ratings.</p>
      <div className="zw-review-list">
        {drafts.map((text, index) => (
          <ReviewCard
            key={text}
            review={{
              name: "Fictional review",
              rating: sampleRatings[index],
              text,
            }}
          />
        ))}
      </div>
    </div>
  );
}
