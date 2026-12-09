import "./CurrencySelector.css";
import { useState } from "react";
import { CurrencyContext, useCurrency } from "../../utils/currencyContext";

const currencies = { INR: "₹ INR", USD: "$ USD", EUR: "€ EUR" };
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
  const { currency, setCurrency } = useCurrency();
  return (
    <select className="zw-currency" aria-label="Shopping currency" value={currency}
      onChange={event => setCurrency(event.target.value)}>
      {Object.entries(currencies).map(([code, label]) => <option key={code} value={code}>{label}</option>)}
    </select>
  );
}
