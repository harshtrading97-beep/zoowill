import { useLanguage } from "../../locales/useLanguage";
import "./CurrencySelector.css";
import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { CurrencyContext, useCurrency } from "../../utils/currencyContext";

const currencies = {
  INR: { symbol: "₹" },
  USD: { symbol: "$" },
  EUR: { symbol: "€" },
};
const codes = Object.keys(currencies);
const key = "zoowill.currency";

export function CurrencyProvider({ children }) {
  const [currency, select] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return Object.hasOwn(currencies, saved) ? saved : "INR";
    } catch { return "INR"; }
  });
  function setCurrency(value) {
    if (!Object.hasOwn(currencies, value)) return;
    select(value);
    try { window.localStorage.setItem(key, value); } catch { /* Storage may be disabled. */ }
  }
  return <CurrencyContext.Provider value={{ currency, setCurrency }}>{children}</CurrencyContext.Provider>;
}

export default function CurrencySelector() {
  const { t } = useLanguage();
  const { currency, setCurrency } = useCurrency();
  const [active, setActive] = useState(null);
  const root = useRef(null);
  const listId = useId();
  const open = active !== null;

  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (!root.current?.contains(event.target)) setActive(null);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  function choose(code) {
    setCurrency(code);
    setActive(null);
  }

  function handleKey(event) {
    if (event.ctrlKey || event.metaKey) return;
    const index = codes.indexOf(active ?? currency);
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp": {
        const step = event.key === "ArrowDown" ? 1 : -1;
        setActive(open ? codes[(index + step + codes.length) % codes.length] : currency);
        break;
      }
      case "Home": setActive(codes[0]); break;
      case "End": setActive(codes.at(-1)); break;
      case "Enter":
      case " ":
        if (open) choose(active);
        else setActive(currency);
        break;
      case "Escape":
        if (!open) return;
        setActive(null);
        break;
      case "Tab":
        setActive(null);
        return;
      default: {
        const match = codes.find(code => code[0] === event.key.toUpperCase());
        if (!match) return;
        setActive(match);
      }
    }
    event.preventDefault();
    event.stopPropagation();
  }

  return (
    <div className="zw-currency" ref={root}>
      <button type="button" role="combobox" className="zw-currency-trigger"
        aria-label={t("currencySelector.active", { currency, name: t(`currencySelector.name.${currency}`) })}
        aria-expanded={open} aria-haspopup="listbox" aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onKeyDown={handleKey} onBlur={() => setActive(null)}
        onClick={() => setActive(open ? null : currency)}>
        <span className="zw-currency-symbol" aria-hidden="true">{currencies[currency].symbol}</span>
        {currency}
        <ChevronDown size={13} aria-hidden="true" />
      </button>
      <ul id={listId} role="listbox" aria-label={t("currencySelector.shoppingCurrency")} className="zw-currency-list" hidden={!open}>
        {codes.map(code => (
          <li key={code} id={`${listId}-${code}`} role="option"
            aria-selected={code === currency} data-active={code === active}
            onMouseDown={event => event.preventDefault()} onClick={() => choose(code)}>
            <span className="zw-currency-symbol" aria-hidden="true">{currencies[code].symbol}</span>
            <span><strong>{code}</strong><small>{t(`currencySelector.name.${code}`)}</small></span>
            {code === currency && <Check size={15} strokeWidth={2.4} aria-hidden="true" />}
          </li>
        ))}
      </ul>
    </div>
  );
}
