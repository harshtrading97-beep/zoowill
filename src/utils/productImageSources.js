export const PRODUCT_IMAGE_WIDTHS = [480, 960];

export function productImageAtWidth(source, width) {
  return source.replace(/\.webp$/, `-${width}.webp`);
}

export function getProductImageSrcSet(source) {
  return PRODUCT_IMAGE_WIDTHS.map((width) => `${productImageAtWidth(source, width)} ${width}w`).join(", ");
}
