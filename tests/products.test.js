import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import { products } from "../src/data/products";

it("every product has a unique id", () => {
  expect(new Set(products.map((product) => product.id)).size).toBe(products.length);
});

it.each(products)("$name has a price, a known segment and an image file", (product) => {
  expect(product.price).toBeGreaterThan(0);
  expect(["ladies-handbags", "backpacks"]).toContain(product.segment);
  expect(existsSync(`public${product.image}`)).toBe(true);
});
