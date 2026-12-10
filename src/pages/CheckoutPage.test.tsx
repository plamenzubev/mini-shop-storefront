import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "@/store/cart-store";
import { CheckoutPage } from "./CheckoutPage";

beforeEach(() => {
  useCartStore.setState({ items: [{ productId: "p1", quantity: 1 }] });
});

function renderCheckout() {
  return render(
    <MemoryRouter initialEntries={["/checkout"]}>
      <CheckoutPage />
    </MemoryRouter>
  );
}

describe("CheckoutPage", () => {
  it("shows validation errors and does not navigate away on empty submit", async () => {
    const user = userEvent.setup();
    renderCheckout();

    await user.click(screen.getByRole("button", { name: /завърши поръчката/i }));

    expect(await screen.findByText(/името трябва да е поне 2 символа/i)).toBeInTheDocument();
    expect(screen.getByText(/въведете валиден имейл адрес/i)).toBeInTheDocument();
    expect(useCartStore.getState().items).toHaveLength(1);
  });

  it("shows the order summary total", async () => {
    renderCheckout();
    expect(screen.getAllByText("$89").length).toBeGreaterThan(0);
  });
});
