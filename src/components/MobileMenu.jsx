// Mobile & Tablet Accordion Navigation Drawer driven by centralized NAV_CATEGORIES.
import { useEffect, useState } from "react";
import { X, ChevronDown, ArrowRight, MessageCircle, Phone, Mail } from "lucide-react";
import { products } from "../data/products";
import {
  NAV_CATEGORIES,
  WHATSAPP_ENQUIRY_URL,
  buildCatalogueHash,
  buildCategoryWhatsAppUrl,
  getCategoryProductCount,
  navigateToCatalogueFilter,
  openProductHash,
} from "../data/navigation";
import { acquireScrollLock, releaseScrollLock } from "../utils/smoothScroll";
import CategoryLink from "./CategoryLink";
import "./Navigation.css";

export default function MobileMenu({ isOpen, onClose }) {
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    acquireScrollLock("mobile-menu");

    const handleKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      releaseScrollLock("mobile-menu");
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  const toggleAccordion = (catId) => {
    setExpandedId((prev) => (prev === catId ? null : catId));
  };

  const handleNavigateFilter = (payload) => {
    onClose?.();
    setTimeout(() => {
      navigateToCatalogueFilter(payload);
    }, 180);
  };

  const handleNavigateItem = (categoryId, col, item) => {
    onClose?.();
    setTimeout(() => {
      if (item.openProductId) {
        openProductHash(item.openProductId);
        return;
      }
      navigateToCatalogueFilter({
        categoryId,
        subId: item.id,
        heading: col.heading,
        itemLabel: item.label,
        productIds: null,
        requiresConfirmation: Boolean(item.requiresConfirmation),
      });
    }, 180);
  };

  return (
    <>
      {isOpen && (
        <div
          className="zw-mob-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        aria-hidden={!isOpen}
        className={`zw-mob-drawer ${isOpen ? "is-open" : "is-closed"}`}
        data-lenis-prevent="true"
      >
        {/* Drawer Header */}
        <div
          style={{
            padding: "16px 20px",
            borderBottom: "1px solid rgba(231, 174, 175, 0.42)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "#F3EFEA",
            flexShrink: 0,
          }}
        >
          <img
            src="/logo.jpeg"
            alt="ZoOwill Equestrian"
            style={{
              height: 38,
              width: "auto",
              objectFit: "contain",
              mixBlendMode: "multiply",
            }}
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(231, 174, 175, 0.55)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "#1A1715",
            }}
          >
            <X size={18} strokeWidth={1.7} />
          </button>
        </div>

        {/* Scrollable 10-Category Accordion List */}
        <nav className="zw-mob-scroll" aria-label="Product Categories">
          {NAV_CATEGORIES.map((cat) => {
            const isExpanded = expandedId === cat.id;
            const panelId = `zw-mob-panel-${cat.id}`;
            const catHref = buildCatalogueHash({ categoryId: cat.id });
            const catCount = getCategoryProductCount(products, cat.id);

            return (
              <div key={cat.id} className="zw-mob-acc-item">
                <div className="zw-mob-acc-header">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => toggleAccordion(cat.id)}
                    className={`zw-mob-acc-title-link ${isExpanded ? "is-expanded" : ""}`}
                    style={{
                      background: "none",
                      border: "none",
                      textAlign: "left",
                      cursor: "pointer",
                    }}
                  >
                    <span className="zw-mob-acc-num">{cat.num}</span>
                    <span>{cat.label}</span>
                  </button>

                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    aria-label={`Toggle ${cat.label} subcategories`}
                    onClick={() => toggleAccordion(cat.id)}
                    className="zw-mob-acc-toggle"
                  >
                    <ChevronDown
                      size={16}
                      strokeWidth={1.8}
                      style={{
                        transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.25s ease",
                      }}
                    />
                  </button>
                </div>

                {isExpanded && (
                  <div id={panelId} className="zw-mob-acc-panel">
                    <a
                      href={catHref}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigateFilter({
                          categoryId: cat.id,
                          subId: null,
                          heading: null,
                          itemLabel: null,
                          productIds: null,
                        });
                      }}
                      className="zw-mob-all-pill"
                    >
                      <span>View All {cat.label} ({catCount})</span>
                      <ArrowRight size={13} strokeWidth={2} />
                    </a>

                    {cat.isPendingConfirmation ? (
                      <div style={{ padding: "4px 6px 2px" }}>
                        <p
                          style={{
                            fontFamily: "'Plus Jakarta Sans', sans-serif",
                            fontSize: 12.5,
                            color: "#5C544E",
                            lineHeight: 1.55,
                            marginBottom: 10,
                          }}
                        >
                          {cat.pendingMessage}
                        </p>
                        <a
                          href={buildCategoryWhatsAppUrl(cat.label)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={onClose}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                            fontFamily: "'Plus Jakarta Sans', sans-serif",
                            fontSize: 11.5,
                            fontWeight: 600,
                            color: "#D44515",
                            textDecoration: "none",
                          }}
                        >
                          <MessageCircle size={13} strokeWidth={1.9} />
                          <span>Enquire on WhatsApp</span>
                        </a>
                      </div>
                    ) : (
                      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                        {cat.columns.map((col) => {
                          return (
                            <div key={col.id}>
                              <a
                                href={buildCatalogueHash({ categoryId: cat.id, subId: col.id })}
                                onClick={(e) => {
                                  e.preventDefault();
                                  handleNavigateFilter({
                                    categoryId: cat.id,
                                    subId: col.id,
                                    heading: col.heading,
                                    itemLabel: col.heading,
                                    productIds: null,
                                  });
                                }}
                                className="zw-mob-group-heading"
                                style={{ textDecoration: "none" }}
                              >
                                {col.heading}
                              </a>

                              <ul
                                style={{
                                  listStyle: "none",
                                  padding: 0,
                                  margin: 0,
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: 1,
                                }}
                              >
                                {col.items.map((item) => {
                                  const itemHref = item.openProductId
                                    ? `#product=${item.openProductId}`
                                    : buildCatalogueHash({ categoryId: cat.id, subId: item.id });

                                  return (
                                    <li key={item.id}>
                                      <CategoryLink
                                        label={item.label}
                                        href={itemHref}
                                        variant="mobile"
                                        onSelect={() => handleNavigateItem(cat.id, col, item)}
                                      />
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Drawer Footer: Direct Contact & WhatsApp Enquiry */}
        <div
          style={{
            padding: "14px 18px calc(16px + env(safe-area-inset-bottom, 0px))",
            borderTop: "1px solid rgba(231, 174, 175, 0.42)",
            background: "#F3EFEA",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            <a
              href="tel:+916394549702"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 11,
                fontWeight: 600,
                color: "#5C544E",
                textDecoration: "none",
              }}
            >
              <Phone size={11} strokeWidth={2} style={{ color: "#D44515" }} />
              <span>+91 63945 49702</span>
            </a>

            <a
              href="mailto:harshtrading97@gmail.com"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 11,
                fontWeight: 600,
                color: "#5C544E",
                textDecoration: "none",
              }}
            >
              <Mail size={11} strokeWidth={2} style={{ color: "#D44515" }} />
              <span>harshtrading97@gmail.com</span>
            </a>
          </div>

          <a
            href={WHATSAPP_ENQUIRY_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="btn btn-terra"
            style={{ width: "100%", justifyContent: "center", textDecoration: "none" }}
          >
            <MessageCircle size={15} strokeWidth={1.9} />
            <span>Enquire on WhatsApp</span>
          </a>
        </div>
      </aside>
    </>
  );
}
