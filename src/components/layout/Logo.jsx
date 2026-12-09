// Zoowill Logo — renders actual brand image with mix-blend-multiply
import { handleImageError } from "../../data/products";

export default function ZoowillLogo({ className = "", height = 48 }) {
  return (
    <img
      src="/logo.jpeg"
      alt="Zoowill Equestrian"
      onError={handleImageError}
      style={{
        height,
        width: "auto",
        objectFit: "contain",
        mixBlendMode: "multiply",
        display: "block",
      }}
      className={className}
    />
  );
}
