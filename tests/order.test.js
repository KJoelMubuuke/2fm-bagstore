import { describe, expect, it } from "vitest";
import { addToCart, changeQuantity, countItems, removeFromCart, totalPrice } from "../src/domain/cart";
import { findProducts } from "../src/domain/catalogue";
import { orderMessage, whatsAppLink } from "../src/domain/order";

const tote = { id: 1, name: "Rose Tote", segment: "ladies-handbags", price: 30000 };
const backpack = { id: 2, name: "City Pack", segment: "backpacks", price: 50000 };

describe("order bag", () => {
  it("adding the same product twice raises its quantity", () => {
    const cart = addToCart(addToCart(addToCart([], tote), backpack), tote);

    expect(cart.map((item) => item.quantity)).toEqual([2, 1]);
    expect(countItems(cart)).toBe(3);
    expect(totalPrice(cart)).toBe(110000);
  });

  it("an item leaves the bag at zero or when removed", () => {
    const cart = addToCart(addToCart([], tote), backpack);

    expect(changeQuantity(cart, 1, -1)).toHaveLength(1);
    expect(removeFromCart(cart, 2)).toHaveLength(1);
    expect(cart).toHaveLength(2);
  });
});

describe("WhatsApp order", () => {
  it("lists every item with the total", () => {
    const message = orderMessage(addToCart(addToCart([], tote), tote), " Sarah ");

    expect(message).toContain("this is Sarah.");
    expect(message).toContain("- Rose Tote x2 (UGX 60,000)");
    expect(message).toContain("Total: UGX 60,000");
  });

  it("the link keeps special characters", () => {
    expect(whatsAppLink("Bags & more")).toMatch(/\?text=Bags%20%26%20more$/);
  });
});

describe("shop", () => {
  it("filters by segment and search text together", () => {
    expect(findProducts([tote, backpack], "all", "")).toHaveLength(2);
    expect(findProducts([tote, backpack], "backpacks", "")).toEqual([backpack]);
    expect(findProducts([tote, backpack], "all", " ROSE ")).toEqual([tote]);
    expect(findProducts([tote, backpack], "backpacks", "rose")).toEqual([]);
  });
});
