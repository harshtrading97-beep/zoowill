import { useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
  ShoppingBag,
  Truck,
} from "lucide-react";
import {
  buildCatalogueHash,
  navigateToCatalogueFilter,
  resolveSubFilterById,
  WHATSAPP_ENQUIRY_URL,
} from "../../data/navigation";
import wholesaleTackImg from "../../assets/brand/wholesale-equestrian-tack.webp";
import { CATALOGUE_META } from "../../data/products";
import { useLanguage } from "../../locales/useLanguage";
import { smoothScrollTo } from "../../utils/smoothScroll";
import ZoowillLogo from "./Logo";
import "./Footer.css";

const WHOLESALE_URL =
  "https://wa.me/916394549702?text=Hello%20Zoowill%20Equestrian%2C%20I%20have%20a%20wholesale%20and%20bulk%20enquiry%20regarding%20your%20catalogue.";

const FOOTER_GROUPS = [
  {
    id: "saddlery",
    links: [
      { id: "englishPolo", categoryId: "saddles", subId: "footer-english-saddles" },
      { id: "dressage", categoryId: "saddles", subId: "footer-dressage-saddles" },
      { id: "jumping", categoryId: "saddles", subId: "footer-jumping-saddles" },
      { id: "polo", categoryId: "saddles", subId: "footer-polo-saddles" },
      { id: "kathis", categoryId: "saddles", subId: "kashmiri-kathis" },
    ],
  },
  {
    id: "horseStable",
    links: [
      { id: "rugs", categoryId: "horsewear", subId: "blankets-sheets" },
      { id: "flyVeilsBoots", categoryId: "horsewear", subId: "footer-fly-veils-boots" },
      { id: "harnesses", categoryId: "harnesses" },
      { id: "halters", categoryId: "halters" },
      { id: "grooming", categoryId: "grooming" },
    ],
  },
  {
    id: "riderTack",
    links: [
      { id: "breeches", categoryId: "rider", subId: "footer-riding-breeches" },
      { id: "protectorsSpurs", categoryId: "rider", subId: "footer-body-protectors-spurs" },
      { id: "stirrups", categoryId: "stirrups", subId: "footer-stirrups-girths" },
      { id: "browbands", categoryId: "bridles", subId: "footer-bridles-browbands" },
      { id: "steelIronBits", categoryId: "bridles", subId: "stainless-steel-iron-bits" },
      { id: "pets", categoryId: "pets" },
    ],
  },
  {
    id: "company",
    links: [
      { id: "about", href: "#about" },
      { id: "orderingHelp", href: "#ordering-help", labelKey: "footer.orderingHelp" },
      { id: "wholesale", href: WHOLESALE_URL, external: true },
      { id: "whatsapp", href: WHATSAPP_ENQUIRY_URL, labelKey: "footer.contact.whatsapp", external: true },
    ],
  },
];

const ORDER_HELP = [
  { id: "ordering", Icon: ShoppingBag },
  { id: "fit", Icon: Ruler },
  { id: "delivery", Icon: Truck },
];

function isPlainClick(event) {
  return event.button === 0 && !event.defaultPrevented &&
    !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

function openCatalogue(event, { categoryId, subId }) {
  if (!isPlainClick(event)) return;
  event.preventDefault();
  const filter = subId ? resolveSubFilterById(subId, categoryId) : null;
  navigateToCatalogueFilter(filter ?? { categoryId }, { reset: categoryId === "all" });
}

export default function Footer({ onGoHome }) {
  const { t } = useLanguage();
  const [openHelpId, setOpenHelpId] = useState(null);

  return (
    <footer id="contact" className="zw-footer">
      <div className="zw-footer__inner">
        <section className="zw-footer__wholesale" aria-labelledby="zw-footer-wholesale-title">
          <div className="zw-footer__wholesale-copy">
            <p className="zw-footer__kicker">{t("footer.forStablesClubsRetailPartners")}</p>
            <h2 id="zw-footer-wholesale-title">{t("footer.lookingForEquestrianEquipmentIn")}</h2>
            <p>{t("footer.whetherYouAreSourcingFor")}</p>
            <div className="zw-footer__actions">
              <a
                href={WHOLESALE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="zw-footer__action zw-footer__action--primary"
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>{t("footer.enquireViaWhatsapp")}</span>
                <ArrowUpRight className="zw-footer__arrow" size={16} aria-hidden="true" />
              </a>
              <a
                href="/#featured"
                onClick={(event) => openCatalogue(event, { categoryId: "all" })}
                className="zw-footer__action"
              >
                <span>{t("footer.exploreTheCatalogue")}</span>
                <ArrowRight className="zw-footer__arrow" size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="zw-footer__photo">
            <img src={wholesaleTackImg} width="1536" height="1024" alt="" loading="lazy" decoding="async" />
          </div>
        </section>

        <section id="ordering-help" className="zw-footer__help" aria-labelledby="zw-footer-help-title">
          <h2 id="zw-footer-help-title">{t("footer.orderingHelp")}</h2>
          <div className="zw-footer__help-items">
            {ORDER_HELP.map(({ Icon, id }) => {
              const isOpen = openHelpId === id;
              const questionId = `zw-footer-help-${id}-question`;
              const answerId = `zw-footer-help-${id}-answer`;

              return (
                <div key={id} className="zw-footer__help-card" data-open={isOpen}>
                  <h3>
                    <button
                      type="button"
                      id={questionId}
                      className="zw-footer__help-trigger"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenHelpId((current) => (current === id ? null : id))}
                    >
                      <span className="zw-footer__help-icon" aria-hidden="true">
                        <Icon size={19} strokeWidth={1.75} />
                      </span>
                      <span>{t(`footer.help.${id}.question`)}</span>
                      <span className="zw-footer__toggle" aria-hidden="true" />
                    </button>
                  </h3>
                  <div
                    id={answerId}
                    className="zw-footer__help-answer"
                    role="region"
                    aria-labelledby={questionId}
                    inert={!isOpen}
                  >
                    <div className="zw-footer__help-answer-inner">
                      <p>{t(`footer.help.${id}.answer`)}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className="zw-footer__main">
          <div className="zw-footer__brand">
            <a
              href="/"
              className="zw-footer__logo"
              onClick={(event) => {
                if (!isPlainClick(event)) return;
                event.preventDefault();
                onGoHome();
              }}
            >
              <ZoowillLogo height={36} />
            </a>
            <p className="zw-footer__description">{t("footer.zoowillEquestrianBringsTogetherTraditional")}</p>
            <address className="zw-footer__contact">
              <p>
                <MapPin size={16} aria-hidden="true" />
                <span>Harsh International · Kanpur, Uttar Pradesh, India</span>
              </p>
              <a href="tel:+916394549702">
                <Phone size={16} aria-hidden="true" />
                <span>+91 63945 49702</span>
              </a>
              <a href={`mailto:${CATALOGUE_META.email}`}>
                <Mail size={16} aria-hidden="true" />
                <span>{CATALOGUE_META.email}</span>
              </a>
            </address>
          </div>

          <nav className="zw-footer__nav" aria-label="Footer">
            {FOOTER_GROUPS.map(({ id, links }) => (
              <div key={id} className="zw-footer__group">
                <h2>{t(`footer.heading.${id}`)}</h2>
                <ul>
                  {links.map((link) => {
                    const href = link.href ?? `/${buildCatalogueHash(link)}`;
                    const Arrow = link.external ? ArrowUpRight : ArrowRight;
                    return (
                      <li key={link.id}>
                        <a
                          href={href}
                          target={link.external ? "_blank" : undefined}
                          rel={link.external ? "noopener noreferrer" : undefined}
                          onClick={link.categoryId ? (event) => openCatalogue(event, link) : undefined}
                        >
                          <span>{t(link.labelKey ?? `footer.link.${link.id}`)}</span>
                          <Arrow size={14} className="zw-footer__arrow" aria-hidden="true" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="zw-footer__bottom">
          <p>{t("footer.2026ZoowillEquestrianHarshInternational")}</p>
          <button type="button" onClick={() => smoothScrollTo(0)} className="zw-footer__top">
            <span>{t("footer.backToTop")}</span>
            <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
