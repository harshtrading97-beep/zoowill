import { Check, ChevronDown, Globe, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { languages } from "../../locales/content";
import { useLanguage } from "../../locales/useLanguage";
import "./LanguageSelector.css";

const options = Object.entries(languages);

export default function LanguageSelector() {
  const { locale, suggestion, choose, t, unavailable } = useLanguage();
  const id = useId();
  const root = useRef(null);
  const trigger = useRef(null);
  const [active, setActive] = useState(null);
  const open = active !== null;
  const selected = options.findIndex(([code]) => code === locale);

  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (!root.current?.contains(event.target)) setActive(null);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  function select(code) {
    choose(code);
    setActive(null);
    trigger.current?.focus();
  }

  function onKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const key = event.key;
    if (key === "ArrowDown" || key === "ArrowUp") {
      const step = key === "ArrowDown" ? 1 : -1;
      setActive(open ? (active + options.length + step) % options.length : selected);
    } else if (key === "Home" || key === "End") {
      setActive(key === "Home" ? 0 : options.length - 1);
    } else if (key === "Enter" || key === " ") {
      if (open) select(options[active][0]);
      else setActive(selected);
    } else if (key === "Escape" && open) {
      setActive(null);
    } else if (key.length === 1) {
      const character = key.toLowerCase();
      const match = options.findIndex(([code, name]) => code.startsWith(character) || name.toLowerCase().startsWith(character));
      if (match < 0) return;
      setActive(match);
    } else return;
    event.preventDefault();
    event.stopPropagation();
  }

  return (
    <div className="zw-language" ref={root}>
      <button type="button" role="combobox" className="zw-language-trigger" ref={trigger}
        aria-label={`${t("language.label")} · ${languages[locale]}`}
        aria-describedby={unavailable && !open ? `${id}-status` : undefined}
        aria-expanded={open} aria-controls={id} aria-haspopup="listbox"
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => setActive(open ? null : selected)} onBlur={() => setActive(null)} onKeyDown={onKeyDown}>
        <Globe size={15} aria-hidden="true" />
        <span aria-hidden="true">{locale.toUpperCase()}</span>
        <ChevronDown className="zw-language-chevron" size={12} aria-hidden="true" />
      </button>
      <ul className="zw-language-list" id={id} role="listbox" aria-label={t("language.label")} hidden={!open}>
        {options.map(([code, name], index) => (
          <li key={code} id={`${id}-${index}`} role="option" aria-label={name} lang={code}
            aria-selected={locale === code} data-active={index === active}
            onMouseDown={(event) => event.preventDefault()} onClick={() => select(code)}>
            <span className="zw-language-code" aria-hidden="true">{code.toUpperCase()}</span>
            <span>{name}</span>
            {locale === code && <Check size={15} strokeWidth={2.4} aria-hidden="true" />}
          </li>
        ))}
      </ul>
      {suggestion && !open && (
        <div className="zw-language-message">
          <button type="button" onClick={() => select(suggestion)}>
            {t("language.suggestion", { language: languages[suggestion] })}
          </button>
          <button type="button" aria-label={t("language.dismissSuggestion")} onClick={() => select("en")}>
            <X size={14} aria-hidden="true" />
          </button>
        </div>
      )}
      {unavailable && !open && <span className="zw-language-message" id={`${id}-status`} role="status">{t("language.unavailable")}</span>}
    </div>
  );
}
