// Reusable Full-Width Desktop Mega Menu component driven by centralized NAV_CATEGORIES.
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { handleImageError } from "../data/products";
import {
  buildCatalogueHash,
  buildCategoryWhatsAppUrl,
  getColumnProductIds,
  navigateToCatalogueFilter,
  openProductHash,
} from "../data/navigation";
import MegaMenuColumn from "./MegaMenuColumn";

export default function MegaMenu({ item, isOpen, onEnter, onLeave, onClose }) {
  if (!item) return null;

  const colCount = item.columns?.length || 0;
  const hasSplitCol = item.columns?.some((c) => c.splitItemsColumns === 2);
  const isCompactWidth = item.isPendingConfirmation || colCount === 1;

  const gridClass = item.isPendingConfirmation
    ? "zw-mega-grid zw-mega-grid--pending"
    : `zw-mega-grid zw-mega-grid--cols-${colCount} ${hasSplitCol ? "is-split" : ""}`;

  const handleMainCategorySelect = (e) => {
    if (e) e.preventDefault();
    navigateToCatalogueFilter({
      categoryId: item.id,
      subId: null,
      heading: null,
      itemLabel: null,
      productIds: null,
    });
    onClose?.();
  };

  const handleHeadingSelect = (categoryId, column) => {
    const columnIds = getColumnProductIds(column);
    navigateToCatalogueFilter({
      categoryId,
      subId: column.id,
      heading: column.heading,
      itemLabel: column.heading,
      productIds: columnIds.length > 0 ? columnIds : null,
    });
    onClose?.();
  };

  const handleItemSelect = (categoryId, column, leafItem) => {
    onClose?.();
    if (leafItem.openProductId) {
      openProductHash(leafItem.openProductId);
      return;
    }

    navigateToCatalogueFilter({
      categoryId,
      subId: leafItem.id,
      heading: column.heading,
      itemLabel: leafItem.label,
      productIds: Array.isArray(leafItem.productIds) ? leafItem.productIds : [],
      requiresConfirmation: Boolean(leafItem.requiresConfirmation),
    });
  };

  const categoryHref = buildCatalogueHash({ categoryId: item.id });

  return (
    <div
      id={`zw-mega-${item.id}`}
      role="region"
      aria-label={`${item.label} submenu`}
      aria-hidden={!isOpen}
      className={`zw-mega-panel ${isOpen ? "is-open" : ""}`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div className="zw-mega-container">
        <div className={gridClass}>
          {item.isPendingConfirmation ? (
            <div className="zw-mega-pending-card">
              <div>
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: "italic",
                    fontSize: 22,
                    fontWeight: 600,
                    color: "#D44515",
                    marginBottom: 8,
                    lineHeight: 1.2,
                  }}
                >
                  Rider &amp; Apparel Collection
                </p>
                <p
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 13.5,
                    color: "#4D4640",
                    lineHeight: 1.65,
                    maxWidth: 460,
                  }}
                >
                  {item.pendingMessage}
                </p>
              </div>

              <div className="zw-mega-pending-actions">
                <a
                  href={categoryHref}
                  onClick={handleMainCategorySelect}
                  className="zw-mega-btn-primary"
                >
                  <span>Explore Rider Essentials</span>
                  <ArrowRight size={13} strokeWidth={2} />
                </a>

                <a
                  href={buildCategoryWhatsAppUrl(item.label)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onClose?.()}
                  className="zw-mega-btn-secondary"
                >
                  <MessageCircle size={13} strokeWidth={1.9} style={{ color: "#D44515" }} />
                  <span>Enquire for Apparel</span>
                </a>
              </div>
            </div>
          ) : (
            item.columns.map((col) => (
              <MegaMenuColumn
                key={col.id}
                categoryId={item.id}
                column={col}
                onHeadingSelect={handleHeadingSelect}
                onItemSelect={handleItemSelect}
              />
            ))
          )}

          {/* Featured Category Card */}
          {item.featured && (
            <a
              href={categoryHref}
              onClick={handleMainCategorySelect}
              className="zw-mega-featured"
              aria-label={`Browse all products in ${item.label}`}
            >
              <img
                src={item.featured.img}
                alt={item.featured.title}
                onError={handleImageError}
                className="zw-mega-featured-img"
              />

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(26,23,21,0.06) 25%, rgba(26,23,21,0.8) 100%)",
                }}
              />

              <div className="zw-mega-featured-arrow" aria-hidden="true">
                <ArrowUpRight size={15} strokeWidth={1.8} />
              </div>

              <div
                style={{
                  position: "absolute",
                  bottom: 16,
                  left: 18,
                  right: 18,
                }}
              >
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 22,
                    fontWeight: 500,
                    color: "#FFFFFF",
                    lineHeight: 1.18,
                  }}
                >
                  {item.featured.title}
                </p>
                <p
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 11.5,
                    color: "rgba(255, 255, 255, 0.86)",
                    marginTop: 4,
                  }}
                >
                  {item.featured.sub}
                </p>
              </div>
            </a>
          )}
        </div>

        {/* Bottom Quick-Jump Strip */}
        <div className={`zw-mega-bottom-bar ${isCompactWidth ? "is-compact" : ""}`}>
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontSize: 15.5,
              color: "#6B625C",
            }}
          >
            {item.shortDesc}
          </span>

          <a
            href={categoryHref}
            onClick={handleMainCategorySelect}
            className="zw-mega-browse-all"
          >
            <span>Browse All {item.label}</span>
            <ArrowRight size={13} strokeWidth={1.9} />
          </a>
        </div>
      </div>
    </div>
  );
}
