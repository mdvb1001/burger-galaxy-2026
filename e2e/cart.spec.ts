import { expect, test, type Page } from "@playwright/test";

async function addToCart(page: Page, slug: string, name: string) {
  await page.goto(`/products/${slug}`);
  await page.getByRole("button", { name: "Add to cart" }).click();
  await expect(page.getByText(`Added ${name} to cart`)).toBeVisible();
}

test("adding an item shows the toast and updates the badge", async ({ page }) => {
  await addToCart(page, "black-burger", "Black Burger");
  await expect(page.getByTestId("cart-count")).toHaveText("1");
});

test("the cart survives a hard reload", async ({ page }) => {
  await addToCart(page, "burger-a", "Burger A");
  await page.getByRole("button", { name: "Add to cart" }).click();
  await expect(page.getByTestId("cart-count")).toHaveText("2");

  await page.goto("/cart");
  await page.reload();

  await expect(page.getByTestId("cart-line")).toHaveCount(1);
  await expect(page.getByTestId("cart-quantity")).toHaveText("2");
  // 2 x $4.99 = $9.98, plus 8.5% tax ($0.85) = $10.83
  await expect(page.getByTestId("cart-total")).toHaveText("$10.83");
});

test("the trash button removes the item", async ({ page }) => {
  await addToCart(page, "mushroom-burger", "Mushroom");
  await page.goto("/cart");
  await expect(page.getByTestId("cart-line")).toHaveCount(1);

  await page.getByRole("button", { name: "Remove Mushroom from cart" }).click();

  await expect(page.getByText("Your cart is empty.")).toBeVisible();
  await expect(page.getByTestId("cart-count")).toHaveCount(0);
});
