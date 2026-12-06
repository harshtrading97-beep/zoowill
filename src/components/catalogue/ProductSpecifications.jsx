export default function ProductSpecifications({ product, compact = false }) {
  const entries = Object.entries(product.specifications ?? {});
  if (!entries.length) return null;

  return (
    <dl className={compact ? "zw-product-facts zw-product-facts--compact" : "zw-product-facts"}>
      {entries.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
