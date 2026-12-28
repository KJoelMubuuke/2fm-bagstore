// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import App from "../src/App";
import { products } from "../src/data/products";

afterEach(cleanup);

it("a customer can add a bag and send the order on WhatsApp", () => {
  const open = vi.spyOn(window, "open").mockImplementation(() => null);
  render(<App />);

  const [add] = screen.getAllByRole("button", { name: "Add to bag" });
  const card = add.closest("article");
  const name = within(card).getByRole("heading").textContent;
  fireEvent.click(add);
  fireEvent.click(screen.getByRole("button", { name: "Place order on WhatsApp" }));

  expect(products.some((product) => product.name === name)).toBe(true);
  expect(decodeURIComponent(open.mock.calls[0][0])).toContain(`- ${name} x1`);
});
