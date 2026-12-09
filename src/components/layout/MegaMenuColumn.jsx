// Reusable Mega Menu Column rendering a subcategory heading + balanced list of CategoryLinks.
import { useLanguage } from "../../locales/useLanguage";
import { ArrowRight } from "lucide-react";
import { buildCatalogueHash } from "../../data/navigation";
import { getProductPath } from "../../utils/productRoutes";
import CategoryLink from "./CategoryLink";

export default function MegaMenuColumn({
  categoryId,
  column,
  onHeadingSelect,
  onItemSelect,
}) {
  const { t, nav } = useLanguage();
  const isSplit = column.splitItemsColumns === 2;

  return (
    <div className={`zw-mega-col ${isSplit ? "is-split" : ""}`}>
      <a
        href={buildCatalogueHash({ categoryId, subId: column.id })}
        onClick={(e) => {
          e.preventDefault();
          onHeadingSelect?.(categoryId, column);
        }}
        className="zw-mega-col-heading"
        title={t("megaMenuColumn.browse", { category: nav(column.heading) })}
      >
        <span>{nav(column.heading)}</span>
        <ArrowRight size={13} strokeWidth={1.8} className="zw-mega-col-arrow" aria-hidden="true" />
      </a>

      <ul className={`zw-mega-list ${isSplit ? "is-two-col" : ""}`}>
        {column.items.map((item) => {
          const href = item.openProductId
            ? getProductPath(item.openProductId)
            : buildCatalogueHash({ categoryId, subId: item.id });

          return (
            <li key={item.id}>
              <CategoryLink
                label={nav(item.label)}
                href={href}
                variant="mega"
                onSelect={() => onItemSelect?.(categoryId, column, item)}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
