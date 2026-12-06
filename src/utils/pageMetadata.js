export function applyPageMetadata({ title, description, noindex = false }) {
  document.title = title;
  document.querySelector('meta[name="description"]').content = description;
  document.querySelector('meta[property="og:title"]').content = title;
  document.querySelector('meta[property="og:description"]').content = description;
  document.querySelector('meta[name="robots"]').content = noindex ? "noindex" : "index, follow";
}
