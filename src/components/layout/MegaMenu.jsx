// Reusable Full-Width Desktop Mega Menu component driven by centralized NAV_CATEGORIES.
import { useLanguage } from "../../locales/useLanguage";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { handleImageError } from "../../data/products";
import {
  buildCatalogueHash,
  getVisibleNavigationColumns,
  navigateToCatalogueFilter,
  openProductHash,
} from "../../data/navigation";
import MegaMenuColumn from "./MegaMenuColumn";

export default function MegaMenu({ item, isOpen, onEnter, onLeave, onClose }) {
  const { t, nav } = useLanguage();
  if (!item) return null;

  const columns = getVisibleNavigationColumns(item);
  const colCount = columns.length;
  const hasSplitCol = columns.some((c) => c.splitItemsColumns === 2);
  const isCompactWidth = colCount === 1;

  const gridClass = `zw-mega-grid zw-mega-grid--cols-${colCount} ${hasSplitCol ? "is-split" : ""}`;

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
    navigateToCatalogueFilter({
      categoryId,
      subId: column.id,
      heading: column.heading,
      itemLabel: column.heading,
      productIds: null,
    });
    onClose?.();
  };

  const handleItemSelect = (categoryId, column, leafItem) => {
    onClose?.();
    if (leafItem.openProductId) {
      openProductHash(leafItem.openProductId, categoryId);
      return;
    }

    navigateToCatalogueFilter({
      categoryId,
      subId: leafItem.id,
      heading: column.heading,
      itemLabel: leafItem.label,
      productIds: null,
      requiresConfirmation: Boolean(leafItem.requiresConfirmation),
    });
  };

  const categoryHref = buildCatalogueHash({ categoryId: item.id });

  return (
    <div
      id={`zw-mega-${item.id}`}
      role="region"
      aria-label={t("megaMenu.submenu", { category: nav(item.label) })}
      inert={!isOpen}
      data-lenis-prevent="true"
      className={`zw-mega-panel ${isOpen ? "is-open" : ""}`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div className="zw-mega-container">
        <div className={gridClass}>
          {columns.map((col) => (
            <MegaMenuColumn
              key={col.id}
              categoryId={item.id}
              column={col}
              onHeadingSelect={handleHeadingSelect}
              onItemSelect={handleItemSelect}
            />
          ))}

          {/* Featured Category Card */}
          {item.featured && (
            <a
              href={categoryHref}
              onClick={handleMainCategorySelect}
              className="zw-mega-featured"
              aria-label={t("megaMenu.browseProducts", { category: nav(item.label) })}
            >
              <img
                src={item.featured.img}
                alt={nav(item.featured.title)}
                loading="lazy"
                decoding="async"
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
                  {nav(item.featured.title)}
                </p>
                <p
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 11.5,
                    color: "rgba(255, 255, 255, 0.86)",
                    marginTop: 4,
                  }}
                >
                  {nav(item.featured.sub)}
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
            {nav(item.shortDesc)}
          </span>

          <a
            href={categoryHref}
            onClick={handleMainCategorySelect}
            className="zw-mega-browse-all"
          >
            <span>{t("megaMenu.browseAll", { category: nav(item.label) })}</span>
            <ArrowRight size={13} strokeWidth={1.9} />
          </a>
        </div>
      </div>
    </div>
  );
}
