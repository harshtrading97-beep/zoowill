import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, RotateCcw, Search, SearchX, X } from "lucide-react";
import { searchCatalogue } from "../../data/catalogueSearch";
import {
  NAV_CATEGORIES,
  buildCatalogueHash,
  getCategoryLabel,
  getProductPrimarySubcategory,
  navigateToCatalogueFilter,
  openProductHash,
} from "../../data/navigation";
import { useLanguage } from "../../locales/useLanguage";
import { useCurrency } from "../../utils/currencyContext";
import { keepDialogFocus } from "../../utils/dialogFocus";
import { productOffer } from "../../utils/pricing";
import { acquireScrollLock, releaseScrollLock } from "../../utils/smoothScroll";
import CurrencySelector from "../layout/CurrencySelector";
import ZoowillLogo from "../layout/Logo";
import { ProductRating } from "../reviews/ProductReviews";
import ProductImage from "./ProductImage";
import "./SearchOverlay.css";

const RESULT_LIMIT = 8;
const RESULTS_ID = "zoowill-search-results";

export default function SearchOverlay({ onClose, onViewProduct }) {
  const { t, dictionary, nav, productText, priceText } = useLanguage();
  const { currency } = useCurrency();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const closeRef = useRef(null);
  const contentRef = useRef(null);
  const backdropPress = useRef(false);
  const searchQuery = query.trim();
  const hasQuery = searchQuery.length >= 2;

  const matches = useMemo(
    () => (hasQuery ? searchCatalogue(searchQuery, undefined, dictionary) : []),
    [hasQuery, searchQuery, dictionary],
  );
  const results = matches.slice(0, RESULT_LIMIT);
  const hasResults = results.length > 0;
  const activeResult = results[activeIndex];
  const matchingLabel = t("searchOverlay.matchingProducts", { shown: results.length, total: matches.length });

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const viewport = window.visualViewport;
    const previousOverflow = document.body.style.overflow;
    const syncViewport = () => {
      dialog.style.setProperty("--search-viewport-height", `${viewport.height}px`);
    };

    if (viewport) {
      syncViewport();
      viewport.addEventListener("resize", syncViewport);
    }
    acquireScrollLock("search-overlay");
    document.body.style.overflow = "hidden";
    dialog.showModal();
    const initialFocus = window.matchMedia("(pointer: coarse)").matches ? closeRef : inputRef;
    initialFocus.current?.focus({ preventScroll: true });

    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      releaseScrollLock("search-overlay");
      viewport?.removeEventListener("resize", syncViewport);
    };
  }, []);

  useEffect(() => {
    if (activeResult) {
      dialogRef.current?.querySelector(`#${RESULTS_ID}-${activeResult.id}`)?.scrollIntoView({ block: "nearest" });
    }
  }, [activeResult]);

  function closeSearch() {
    dialogRef.current.close();
    onClose();
  }

  function updateQuery(value) {
    setQuery(value);
    setActiveIndex(-1);
    if (contentRef.current) contentRef.current.scrollTop = 0;
  }

  function clearSearch() {
    updateQuery("");
    inputRef.current?.focus({ preventScroll: true });
  }

  function openProduct(product) {
    closeSearch();
    if (onViewProduct) onViewProduct(product);
    else openProductHash(product.id);
  }

  function browseCatalogue(filter) {
    closeSearch();
    navigateToCatalogueFilter(filter);
  }

  function submitSearch(event) {
    event.preventDefault();
    if (!searchQuery) {
      inputRef.current?.focus({ preventScroll: true });
      return;
    }
    if (hasResults) openProduct(activeResult ?? results[0]);
    else browseCatalogue({ categoryId: "all", searchQuery });
  }

  function handleInputKeyDown(event) {
    if (event.nativeEvent.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
    const { key } = event;
    if (!hasResults || (key !== "ArrowDown" && key !== "ArrowUp")) return;
    event.preventDefault();
    setActiveIndex((index) => {
      if (!results[index]) return key === "ArrowDown" ? 0 : results.length - 1;
      const step = key === "ArrowDown" ? 1 : -1;
      return (index + step + results.length) % results.length;
    });
  }

  return (
    <dialog
      id="zoowill-catalogue-search"
      ref={dialogRef}
      className="zw-search-dialog"
      aria-labelledby="zoowill-search-title"
      data-lenis-prevent
      onCancel={(event) => {
        event.preventDefault();
        closeSearch();
      }}
      onKeyDown={keepDialogFocus}
      onPointerDown={(event) => {
        backdropPress.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (backdropPress.current && event.target === event.currentTarget) closeSearch();
        backdropPress.current = false;
      }}
    >
      <div className="zw-search-panel">
        <header className="zw-search-header">
          <div className="zw-search-topbar">
            <ZoowillLogo height={33} />
            <div className="zw-search-tools">
              <CurrencySelector />
              <button
                ref={closeRef}
                type="button"
                onClick={closeSearch}
                aria-label={t("searchOverlay.closeSearch")}
                className="zw-search-close"
              >
                <kbd aria-hidden="true">Esc</kbd>
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
          <h2 id="zoowill-search-title">{t("searchOverlay.findWhatYouReLooking")}</h2>
          <form className="zw-search-input-box" role="search" onSubmit={submitSearch}>
            <button type="submit" className="zw-search-submit" aria-label={t("searchOverlay.searchZoowillProducts")}>
              <Search size={20} strokeWidth={1.8} aria-hidden="true" />
            </button>
            <input
              ref={inputRef}
              type="text"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={hasResults}
              aria-controls={hasResults ? RESULTS_ID : undefined}
              aria-activedescendant={activeResult ? `${RESULTS_ID}-${activeResult.id}` : undefined}
              aria-label={t("searchOverlay.searchZoowillProducts")}
              value={query}
              onChange={(event) => updateQuery(event.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder={t("searchOverlay.searchSaddlesBridlesHorsewearJhool")}
              autoComplete="off"
              enterKeyHint="search"
            />
            {query && (
              <button type="button" onClick={clearSearch} aria-label={t("searchOverlay.clearSearch")} className="zw-search-clear">
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </form>
          <p role="status" className="sr-only">
            {hasResults ? matchingLabel : hasQuery ? t("searchOverlay.noMatchingProductsFound") : ""}
          </p>
        </header>

        <div className="zw-search-content" ref={contentRef}>
          {hasResults ? (
            <>
              <div className="zw-search-results-bar">
                <p id="zoowill-search-matches">{matchingLabel}</p>
                {matches.length > results.length && (
                  <button
                    type="button"
                    className="zw-search-view-all"
                    onClick={() => browseCatalogue({ categoryId: "all", searchQuery })}
                  >
                    {t("searchOverlay.viewAll", { total: matches.length })}
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                )}
              </div>
              <ul id={RESULTS_ID} role="listbox" aria-labelledby="zoowill-search-matches" className="zw-search-results">
                {results.map((product, index) => {
                  const subcategory = getProductPrimarySubcategory(product);
                  return (
                    <li
                      key={product.id}
                      id={`${RESULTS_ID}-${product.id}`}
                      role="option"
                      aria-selected={index === activeIndex}
                      className="zw-search-result"
                      onClick={() => openProduct(product)}
                    >
                      <span className="zw-search-result-image" aria-hidden="true">
                        <ProductImage product={product} />
                      </span>
                      <span className="zw-search-result-copy">
                        <span className="zw-search-result-category">
                          {nav(getCategoryLabel(product.category))}
                          {subcategory && ` / ${nav(subcategory.label)}`}
                        </span>
                        <span className="zw-search-result-title">{productText(product, "name")}</span>
                        <span className="zw-search-result-caption">{productText(product, "caption")}</span>
                        <ProductRating productId={product.id} />
                        <span className="zw-search-result-price">{priceText(productOffer(product, currency))}</span>
                      </span>
                      <span className="zw-search-result-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <>
              {hasQuery && (
                <div className="zw-search-empty">
                  <SearchX size={23} aria-hidden="true" />
                  <div>
                    <p>{t("searchOverlay.noMatchingProductsFound")}</p>
                    <button type="button" onClick={clearSearch} className="zw-search-view-all">
                      <RotateCcw size={14} aria-hidden="true" />
                      {t("searchOverlay.resetSearch")}
                    </button>
                  </div>
                </div>
              )}
              <nav aria-labelledby="zoowill-search-collections" className="zw-search-collections">
                <h3 id="zoowill-search-collections">{t("searchOverlay.browseByCollection")}</h3>
                <div className="zw-search-grid">
                  {[...NAV_CATEGORIES, { id: "all" }].map(({ id, label }) => (
                    <a
                      key={id}
                      href={`/${buildCatalogueHash({ categoryId: id })}`}
                      className={id === "all" ? "zw-search-category zw-search-category--all" : "zw-search-category"}
                      onClick={(event) => {
                        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                        event.preventDefault();
                        browseCatalogue({ categoryId: id });
                      }}
                    >
                      <span>{label ? nav(label) : t("footer.exploreTheCatalogue")}</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </nav>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
