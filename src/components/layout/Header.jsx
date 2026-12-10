import { useLanguage } from "../../locales/useLanguage";
import { useState, useEffect } from "react";
import { Search, Menu, ArrowUpRight, Phone, Mail, MessageCircle } from "lucide-react";
import { WHATSAPP_ENQUIRY_URL } from "../../data/navigation";
import CurrencySelector from "./CurrencySelector";
import LanguageSelector from "./LanguageSelector";
import Navbar from "./Navbar";
import SearchOverlay from "../catalogue/SearchOverlay";

export default function Header({ onMobileMenuOpen, onViewProduct, onGoHome, isDisabled }) {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchShortcut = /Macintosh/.test(navigator.userAgent) ? "⌘ K" : "Ctrl K";

  if (isDisabled && searchOpen) setSearchOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (!isDisabled && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!e.repeat) setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDisabled]);

  return (
    <>
      <style>{`
        @keyframes zwHeaderSlideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .zw-site-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 50;
          padding-top: env(safe-area-inset-top, 0px);
          background: #F3EFEA;
          animation: zwHeaderSlideDown 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          transition: box-shadow 0.32s ease;
        }
        .zw-site-header.is-scrolled {
          box-shadow: 0 12px 34px -12px rgba(26, 23, 21, 0.14);
        }

        .zw-utility-bar {
          background: #F3EFEA;
          border-bottom: 1px solid rgba(231, 174, 175, 0.45);
          padding: 6px 12px;
        }
        @media (min-width: 768px) {
          .zw-utility-bar {
            padding: 7px 28px;
          }
        }
        .zw-utility-mobile {
          align-items: center;
          justify-content: center;
          gap: 10px;
          white-space: nowrap;
        }
        .zw-utility-caption {
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        @media (max-width: 1023px) {
          .zw-utility-caption {
            display: none;
          }
        }
        @media (max-width: 520px) {
          .zw-utility-mobile a[href^="mailto:"] {
            padding: 6px;
          }
          .zw-utility-mobile a[href^="mailto:"] span {
            display: none;
          }
        }
        @media (max-width: 360px) {
          .zw-site-header .zw-utility-bar {
            gap: 7px;
            padding-inline: 8px;
          }
          .zw-utility-mobile {
            gap: 4px;
          }
          .zw-utility-mobile > span {
            display: none;
          }
          .zw-utility-mobile .zw-contact-link {
            letter-spacing: 0.02em;
          }
        }

        .zw-contact-link {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.06em;
          color: #5C544E;
          text-decoration: none;
          transition: color 0.22s ease;
        }
        .zw-contact-link:hover {
          color: #D44515;
        }
        @media (min-width: 768px) {
          .zw-contact-link {
            font-size: 10.5px;
            letter-spacing: 0.08em;
          }
        }

        .zw-main-header {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 10px;
          height: 62px;
          padding: 0 14px;
          background: rgba(255, 253, 250, 0.96);
          backdrop-filter: blur(22px);
          -webkit-backdrop-filter: blur(22px);
          border-bottom: 1px solid #ebddd3;
          transition: height 0.3s ease, background 0.3s ease;
        }
        .zw-site-header.is-scrolled .zw-main-header {
          background: rgba(255, 253, 250, 0.98);
        }
        @media (min-width: 768px) {
          .zw-main-header {
            height: 74px;
            padding: 0 28px;
          }
          .zw-site-header.is-scrolled .zw-main-header {
            height: 66px;
          }
        }

        .zw-header-search-btn {
          justify-self: start;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          width: 44px;
          height: 44px;
          padding: 0;
          border-radius: 50%;
          background: #faf5ef;
          border: 1px solid #e3cfc3;
          color: #5C544E;
          cursor: pointer;
          transition: background 0.2s ease, border-color 0.2s ease;
        }
        .zw-header-search-btn:hover,
        .zw-header-search-btn[aria-expanded="true"] {
          border-color: #b78067;
          background: #fffaf5;
        }
        .zw-header-search-label,
        .zw-kbd-hint {
          display: none;
        }
        .zw-header-search-label {
          font-size: 12px;
          color: #62564e;
        }
        @media (min-width: 860px) {
          .zw-header-search-btn {
            width: auto;
            height: 40px;
            padding: 0 14px 0 15px;
            border-radius: 100px;
            min-width: 245px;
            justify-content: space-between;
          }
          .zw-header-search-label,
          .zw-kbd-hint {
            display: inline;
          }
        }

        .zw-kbd-hint {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 10px;
          font-weight: 600;
          color: #6b584d;
          background: #fffaf5;
          border: 1px solid #e6d4c8;
          border-radius: 6px;
          padding: 2px 6px;
          letter-spacing: 0.04em;
          white-space: nowrap;
        }

        .zw-brand-logo-link {
          justify-self: center;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .zw-brand-logo-link:hover {
          transform: scale(1.03);
        }
        .zw-brand-logo-img {
          height: 42px;
          width: auto;
          object-fit: contain;
          mix-blend-mode: multiply;
          display: block;
          transition: height 0.3s ease;
        }
        @media (min-width: 768px) {
          .zw-brand-logo-img {
            height: 50px;
          }
          .zw-site-header.is-scrolled .zw-brand-logo-img {
            height: 44px;
          }
        }

        .zw-header-right-slot {
          justify-self: end;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .zw-enquire-pill {
          display: none;
        }
        @media (min-width: 768px) {
          .zw-enquire-pill {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            padding: 6px 6px 6px 16px;
            border-radius: 100px;
            background: #fff7ef;
            border: 1px solid #d9b9a8;
            color: #4d3024;
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            text-decoration: none;
            transition: background 0.2s ease, border-color 0.2s ease;
          }

          .zw-enquire-pill:hover {
            background: #fae9dd;
            border-color: #b78067;
          }

          .zw-enquire-inner {
            display: inline-flex;
            align-items: center;
            gap: 8px;
          }

          .zw-enquire-arrow-badge {
            width: 28px;
            height: 28px;
            border-radius: 50%;
            background: #f1e0d3;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            color: #813f29;
            transition: background 0.2s ease;
          }
          .zw-enquire-pill:hover .zw-enquire-arrow-badge {
            background: #fff8f0;
          }
        }

        /* Mobile Direct WhatsApp Enquire Icon Button */
        .zw-mobile-enquire-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #fff7ef;
          border: 1px solid #d9b9a8;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #813f29;
          text-decoration: none;
          transition: background 0.2s ease;
        }
        .zw-mobile-enquire-btn:hover,
        .zw-mobile-enquire-btn:active {
          background: #fae9dd;
        }
        @media (min-width: 768px) {
          .zw-mobile-enquire-btn {
            display: none;
          }
        }

        .zw-mobile-menu-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #FFFFFF;
          border: 1px solid rgba(231, 174, 175, 0.55);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #1A1715;
          box-shadow: 0 2px 10px rgba(26, 23, 21, 0.04);
          transition: all 0.22s ease;
        }
        .zw-mobile-menu-btn:hover {
          border-color: #D44515;
          color: #D44515;
        }
        @media (min-width: 1024px) {
          .zw-mobile-menu-btn {
            display: none;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .zw-site-header {
            animation: none;
          }
          .zw-site-header,
          .zw-main-header,
          .zw-brand-logo-img,
          .zw-brand-logo-link {
            transition: none;
          }
        }
      `}</style>

      <header className={`zw-site-header ${scrolled ? "is-scrolled" : ""}`}>
        {/* ── Top Utility Bar (Direct Contact + Brand Craftsmanship) ── */}
        <div className="zw-utility-bar">
          {/* Mobile Direct Call & Email Strip */}
          <div className="zw-utility-mobile flex md:hidden">
            <a href="tel:+916394549702" className="zw-contact-link">
              <Phone size={10} strokeWidth={2} style={{ color: "#D44515", flexShrink: 0 }} />
              <span>+91 63945 49702</span>
            </a>
            <span style={{ width: 1, height: 10, background: "rgba(231, 174, 175, 0.7)" }} />
            <a href="mailto:harshtrading97@gmail.com" aria-label={t("header.emailZoowill")} className="zw-contact-link">
              <Mail size={10} strokeWidth={2} style={{ color: "#D44515", flexShrink: 0 }} />
              <span>harshtrading97@gmail.com</span>
            </a>
          </div>

          {/* Desktop Editorial + Direct Contact Strip */}
          <div
            className="hidden md:flex zw-utility-desktop"
            style={{
              maxWidth: 1400,
              margin: "0 auto",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <span
              className="zw-utility-caption"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 10.5,
                fontWeight: 500,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#6B625C",
              }}
            >{t("header.handcraftedSaddleryStableEssentialsRetail")}</span>

            <div style={{ display: "flex", gap: 16, alignItems: "center", flexShrink: 0, whiteSpace: "nowrap" }}>
              <a href="tel:+916394549702" className="zw-contact-link">
                <Phone size={11} strokeWidth={2} style={{ color: "#D44515" }} />
                <span>+91 63945 49702</span>
              </a>
              <span style={{ width: 1, height: 11, background: "rgba(231, 174, 175, 0.65)" }} />
              <a href="mailto:harshtrading97@gmail.com" aria-label={t("header.emailZoowill")} className="zw-contact-link">
                <Mail size={11} strokeWidth={2} style={{ color: "#D44515" }} />
                <span>harshtrading97@gmail.com</span>
              </a>
            </div>
          </div>
          <CurrencySelector />
          <LanguageSelector />
        </div>

        {/* ── Main Header Row (Symmetrical 3-Column) ── */}
        <div className="zw-main-header">
          {/* Left: Search Trigger */}
          <button
            type="button"
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true });
              setSearchOpen(true);
            }}
            aria-label={t("header.openProductSearch")}
            aria-keyshortcuts="Control+K Meta+K"
            aria-haspopup="dialog"
            aria-expanded={searchOpen}
            aria-controls={searchOpen ? "zoowill-catalogue-search" : undefined}
            className="zw-header-search-btn"
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <Search size={15} strokeWidth={1.8} style={{ color: "#D44515", flexShrink: 0 }} />
              <span className="zw-header-search-label">{t("header.searchSaddlesTack")}</span>
            </span>
            <kbd className="zw-kbd-hint" aria-hidden="true">{searchShortcut}</kbd>
          </button>

          {/* Center: Zoowill Brand Logo — resets active filters & scrolls to top */}
          <a
            href="/"
            className="zw-brand-logo-link"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              onGoHome();
            }}
            aria-label={t("header.home")}
          >
            <img
              src="/logo.jpeg"
              alt="Zoowill Equestrian"
              className="zw-brand-logo-img"
            />
          </a>

          {/* Right: Bespoke Enquire Pill + Mobile Quick Enquiry & Menu */}
          <div className="zw-header-right-slot">
            <a
              href={WHATSAPP_ENQUIRY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="zw-enquire-pill"
            >
              <span className="zw-enquire-inner">
                <MessageCircle size={14} strokeWidth={1.9} style={{ color: "#963C29" }} aria-hidden="true" />
                <span>{t("header.enquireWithUs")}</span>
              </span>
              <span className="zw-enquire-arrow-badge" aria-hidden="true">
                <ArrowUpRight size={13} strokeWidth={2.1} />
              </span>
            </a>

            <a
              href={WHATSAPP_ENQUIRY_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("header.enquireOnWhatsapp")}
              className="zw-mobile-enquire-btn"
            >
              <MessageCircle size={17} strokeWidth={1.8} />
            </a>

            <button
              type="button"
              onClick={onMobileMenuOpen}
              data-mobile-menu-trigger
              aria-label={t("header.openNavigationMenu")}
              className="zw-mobile-menu-btn"
            >
              <Menu size={19} strokeWidth={1.7} />
            </button>
          </div>
        </div>

        {/* ── Reusable 10-Category Desktop Navbar & Full-Width Mega Menu ── */}
        <Navbar />
      </header>

      {searchOpen && !isDisabled && (
        <SearchOverlay onClose={() => setSearchOpen(false)} onViewProduct={onViewProduct} />
      )}
    </>
  );
}
