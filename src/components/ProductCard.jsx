import { useState } from "react";
import { Check, Eye } from "lucide-react";
import { formatPrice, handleImageError } from "../data/products";
import { getCategoryLabel } from "../data/navigation";

const COLOR_MAP = {
  Black: "#1A1715", Brown: "#7B4D2A", Tan: "#C4956A", White: "#F5F5F0",
  Blue: "#4A7BC4", Red: "#C0392B", Beige: "#D4B896", Silver: "#A0A0A8",
  Gold: "#C8A84B", Bronze: "#8B6914", Green: "#4A8A5A", Natural: "#D4B896", Multi: "#E7AEAF",
  Yellow: "#EAB308", Orange: "#EA580C", Turquoise: "#0D9488", Grey: "#6B7280", Purple: "#7C3AED", Pink: "#EC4899",
};

export default function ProductCard({ product, onView }) {
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || "");
  const [selectedSize,  setSelectedSize]  = useState(product.sizes?.[0] || "");
  const [hovered, setHovered] = useState(false);

  const variantData = product.variantMap?.[selectedColor] || product.variants?.[selectedColor];
  const displayImage = variantData?.image || product.image;
  const displayName = variantData?.name || product.name;
  const categoryLabel = getCategoryLabel(product.category);

  return (
    <div
      className="product-card"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
        background: "white",
        borderRadius: 18,
        padding: "10px 10px 14px",
        border: `1px solid ${hovered ? "rgba(212,69,21,0.4)" : "rgba(231,174,175,0.32)"}`,
        boxShadow: hovered
          ? "0 24px 60px -10px rgba(26,23,21,0.12)"
          : "0 4px 20px -6px rgba(26,23,21,0.06)",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        transition: "transform 0.32s cubic-bezier(0.22,1,0.36,1), box-shadow 0.32s ease, border-color 0.25s ease",
        cursor: "pointer",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onView(product)}
    >
      <div>
        <a
          href={`#product=${product.id}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onView(product);
          }}
          aria-label={`View ${displayName}`}
          style={{
            display: "block",
            position: "relative",
            borderRadius: 13,
            overflow: "hidden",
            background: "#F3EFEA",
            aspectRatio: "4 / 4.2",
            marginBottom: 10,
            textDecoration: "none",
          }}
        >
          <img
            src={displayImage}
            alt={`${displayName} — ${categoryLabel}`}
            loading="lazy"
            decoding="async"
            onError={handleImageError}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              transform: hovered ? "scale(1.06)" : "scale(1)",
              transition: "transform 0.7s cubic-bezier(0.22,1,0.36,1)",
            }}
          />

          <div style={{ position: "absolute", top: 8, left: 8, right: 8, pointerEvents: "none" }}>
            <span className="badge" style={{ maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {product.badge}
            </span>
          </div>

          <div className="prod-hover-overlay">
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                background: "white",
                border: "none",
                borderRadius: 100,
                padding: "10px 18px",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 10.5,
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#1A1715",
                boxShadow: "0 4px 14px -4px rgba(26,23,21,0.18)",
              }}
            >
              <Eye size={13} strokeWidth={1.6} /> View Details
            </span>
          </div>
        </a>

        <div style={{ paddingLeft: 2, paddingRight: 2 }}>
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 9.5,
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#8C827A",
              marginBottom: 4,
            }}
          >
            {categoryLabel}
          </p>

          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(15px, 1.3vw, 17.5px)",
              fontWeight: 500,
              color: "#1A1715",
              lineHeight: 1.28,
              marginBottom: 8,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              minHeight: "2.56em",
            }}
          >
            {displayName}
          </p>

          {product.colors?.length > 0 && (
            <div style={{ display: "flex", gap: 5, alignItems: "center", marginBottom: 8, flexWrap: "wrap" }}>
              {product.colors.map((c) => {
                const isSelected = selectedColor === c;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={isSelected}
                    title={`Colour: ${c}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedColor(c);
                    }}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                      padding: "3px 8px 3px 5px",
                      borderRadius: 100,
                      border: `1.5px solid ${isSelected ? "#D44515" : "rgba(26,23,21,0.14)"}`,
                      background: isSelected ? "#FDF4F4" : "#FFFFFF",
                      color: isSelected ? "#D44515" : "#5C544E",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 10,
                      fontWeight: isSelected ? 700 : 500,
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        background: COLOR_MAP[c] || "#C8B6A6",
                        border: "1px solid rgba(26,23,21,0.22)",
                        flexShrink: 0,
                      }}
                    />
                    <span>{c}</span>
                    {isSelected && <Check size={9} strokeWidth={2.4} style={{ color: "#D44515" }} />}
                  </button>
                );
              })}
            </div>
          )}

          {product.sizes?.length > 1 && (
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 8 }}>
              {product.sizes.slice(0, 3).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  aria-pressed={selectedSize === sz}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSize(sz);
                  }}
                  className={`size-pill ${selectedSize === sz ? "active" : ""}`}
                >
                  {sz}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div
        style={{
          paddingLeft: 2,
          paddingRight: 2,
          paddingTop: 8,
          borderTop: "1px solid rgba(231,174,175,0.22)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 6,
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 5, flexWrap: "wrap" }}>
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(14px, 1.2vw, 16px)",
              fontWeight: 700,
              color: "#1A1715",
              letterSpacing: "-0.01em",
            }}
          >
            {formatPrice(product.priceINR, product.priceMax)}
          </p>
          {product.mrp && product.mrp > product.priceINR && (
            <span style={{ fontSize: 10.5, color: "#9E948C", textDecoration: "line-through" }}>
              ₹{product.mrp.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onView(product);
          }}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: "0.06em",
            color: hovered ? "#D44515" : "#1A1715",
            display: "inline-flex",
            alignItems: "center",
            gap: 3,
            transition: "color 0.25s",
          }}
        >
          Details →
        </button>
      </div>
    </div>
  );
}
