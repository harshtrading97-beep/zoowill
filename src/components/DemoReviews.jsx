import draftSource from "../../docs/PRODUCT_REVIEW_DRAFTS.md?raw";
import demoPortraits from "../assets/demo-review-portraits.jpg";
import ReviewCard from "./ReviewCard";

const prefix = "- **DEMO** — ";
const sampleRatings = [5, 5, 4, 5, 5];
// Names follow the portrait sheet from left to right, then top to bottom.
const profileNames = [
  "Ananya Mehta", "Rohan Rathore", "Ishita Sen",
  "Nilesh Patil", "Kavita Iyer", "Arjun Bhat",
  "Neha Deshpande", "Vikram Sethi", "Riya Nair",
];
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
      <p className="zw-review-disclosure">Demo reviews use fictional profiles and illustrative star ratings.</p>
      <div className="zw-review-list">
        {drafts.map((text, index) => {
          const profileIndex = ((productId - 1) * sampleRatings.length + index) % profileNames.length;
          const column = profileIndex % 3;
          const row = Math.floor(profileIndex / 3);

          return (
            <ReviewCard
              key={text}
              avatar={(
                <span
                  className="zw-review-avatar-photo"
                  style={{
                    backgroundImage: `url(${demoPortraits})`,
                    backgroundPosition: `${column * 50}% ${row * 50}%`,
                  }}
                />
              )}
              review={{ name: profileNames[profileIndex], rating: sampleRatings[index], text }}
            />
          );
        })}
      </div>
    </div>
  );
}
