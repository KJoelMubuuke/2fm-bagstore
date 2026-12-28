/** Products in a segment ("all" for every one) whose name or segment contains the search text. */
export function findProducts(products, segment, search) {
  const text = search.trim().toLowerCase();
  return products.filter(
    (product) =>
      (segment === "all" || product.segment === segment) &&
      `${product.name} ${product.segment}`.toLowerCase().includes(text)
  );
}
