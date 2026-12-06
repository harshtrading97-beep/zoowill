export function getProductPath(id) {
  return `/products/${id}`;
}

export function getProductIdFromPath(pathname) {
  return pathname.match(/^\/products\/([1-9]\d*)(?:\.html|\/)?$/)?.[1] ?? null;
}
