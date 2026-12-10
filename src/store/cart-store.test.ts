import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "./cart-store";

beforeEach(() => {
  useCartStore.setState({ items: [] });
  localStorage.clear();
});

describe("useCartStore", () => {
  it("adds a new item", () => {
    useCartStore.getState().addItem("p1");
    expect(useCartStore.getState().items).toEqual([{ productId: "p1", quantity: 1 }]);
  });

  it("merges quantity when adding an existing item", () => {
    useCartStore.getState().addItem("p1", 2);
    useCartStore.getState().addItem("p1", 3);
    expect(useCartStore.getState().items).toEqual([{ productId: "p1", quantity: 5 }]);
  });

  it("removes an item", () => {
    useCartStore.getState().addItem("p1");
    useCartStore.getState().addItem("p2");
    useCartStore.getState().removeItem("p1");
    expect(useCartStore.getState().items).toEqual([{ productId: "p2", quantity: 1 }]);
  });

  it("setQuantity updates the quantity", () => {
    useCartStore.getState().addItem("p1");
    useCartStore.getState().setQuantity("p1", 4);
    expect(useCartStore.getState().items).toEqual([{ productId: "p1", quantity: 4 }]);
  });

  it("setQuantity to zero or less removes the item", () => {
    useCartStore.getState().addItem("p1");
    useCartStore.getState().setQuantity("p1", 0);
    expect(useCartStore.getState().items).toEqual([]);
  });

  it("clear empties the cart", () => {
    useCartStore.getState().addItem("p1");
    useCartStore.getState().addItem("p2");
    useCartStore.getState().clear();
    expect(useCartStore.getState().items).toEqual([]);
  });
});
