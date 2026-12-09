import { useLanguage } from "../../locales/useLanguage";

export default function ProductSpecifications({ product, compact = false }) {
  const { specText } = useLanguage();
  const entries = Object.entries(product.specifications ?? {});
  if (!entries.length) return null;

  return (
    <dl className={compact ? "zw-product-facts zw-product-facts--compact" : "zw-product-facts"}>
      {entries.map(([label, value]) => {
        const [name, detail] = specText(product, label, value);
        return <div key={label}><dt>{name}</dt><dd>{detail}</dd></div>;
      })}
    </dl>
  );
}
