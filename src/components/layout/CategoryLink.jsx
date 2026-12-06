// Reusable Category Link component shared across desktop MegaMenu and mobile Accordion.

export default function CategoryLink({
  label,
  href = "#featured",
  onSelect,
  variant = "mega",
  className = "",
}) {
  return (
    <a
      href={href}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        onSelect?.();
      }}
      className={`zw-cat-link zw-cat-link--${variant} ${className}`.trim()}
    >
      {variant === "mega" && <span className="zw-cat-link-dot" aria-hidden="true" />}
      <span>{label}</span>
    </a>
  );
}
