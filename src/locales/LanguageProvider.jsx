import { useEffect, useMemo, useState } from "react";
import en from "./en.json";
import { languages, specificationKey, translateNavigation } from "./content";
import { LanguageContext } from "./useLanguage";

const loadLocale = import.meta.glob("./generated/*.json", { import: "default" });
const empty = {};
const storageKey = "zoowill.language";

function preference() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (Object.hasOwn(languages, saved)) return { locale: saved, suggestion: null };
  } catch { /* Storage may be disabled. */ }
  const preferred = (navigator.languages ?? [navigator.language])
    .map((code) => code.toLowerCase().split("-")[0])
    .find((code) => Object.hasOwn(languages, code));
  return { locale: "en", suggestion: preferred && preferred !== "en" ? preferred : null };
}

export default function LanguageProvider({ children }) {
  const [{ locale, suggestion }, setPreference] = useState(preference);
  const [loaded, setLoaded] = useState({ locale: "en", messages: empty });

  function choose(nextLocale) {
    if (!Object.hasOwn(languages, nextLocale)) return;
    setPreference({ locale: nextLocale, suggestion: null });
    try { localStorage.setItem(storageKey, nextLocale); } catch { /* Storage may be disabled. */ }
  }

  useEffect(() => {
    const load = loadLocale[`./generated/${locale}.json`];
    let current = true;
    (load ? load() : Promise.resolve(empty)).catch(() => empty).then((messages) => {
      if (current) setLoaded({ locale, messages });
    });
    return () => { current = false; };
  }, [locale]);

  const dictionary = loaded.messages;
  const hasTranslations = dictionary !== empty && Object.keys(dictionary).length > 0;
  useEffect(() => {
    document.documentElement.lang = hasTranslations ? loaded.locale : "en";
  }, [loaded.locale, hasTranslations]);

  const copy = useMemo(() => {
    function t(key, replacements = {}) {
      return (dictionary[key] ?? en[key] ?? "").replace(/\{(\w+)\}/g, (match, name) => replacements[name] ?? match);
    }
    return {
      dictionary, t,
      nav(text) { return translateNavigation(text, dictionary); },
      productText(product, field, fallback = product[field]) { return dictionary[`product.${product.id}.${field}`] ?? fallback; },
      priceText(offer) {
        if (offer.price !== null) return offer.priceLabel;
        return t(offer.buyUrl ? "offer.checkPrice" : "offer.priceOnEnquiry", { seller: offer.seller });
      },
      buyText(offer) { return t(offer.buyUrl ? "offer.viewOn" : "offer.buyingOptions", { seller: offer.seller }); },
      discountText(discount) {
        const percent = discount?.match(/^(\d+%) off$/i)?.[1];
        return percent ? t("offer.discount", { percent }) : discount;
      },
      specText(product, label, value) {
        const key = specificationKey(label);
        return [dictionary[key] ?? label, dictionary[`product.${product.id}.${key}`] ?? value];
      },
    };
  }, [dictionary]);

  return (
    <LanguageContext.Provider value={{ ...copy, locale, suggestion, choose, unavailable: locale !== "en" && loaded.locale === locale && !hasTranslations }}>
      {children}
    </LanguageContext.Provider>
  );
}
