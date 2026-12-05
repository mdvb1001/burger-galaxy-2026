import { expect, test } from "@playwright/test";

const productCards = (page: import("@playwright/test").Page) =>
  page.getByRole("main").getByRole("listitem");

test("filters the menu in place on the home page", async ({ page }) => {
  await page.goto("/");
  await expect(productCards(page)).toHaveCount(6);

  const search = page.getByRole("searchbox", { name: "Search the menu" });
  await search.fill("fries");
  await search.press("Enter");

  await expect(page).toHaveURL("/?q=fries");
  await expect(productCards(page)).toHaveCount(1);
  await expect(page.getByRole("link", { name: /Fries with Ketchup/ })).toBeVisible();
});

test("searching from another page lands on the filtered menu", async ({ page }) => {
  await page.goto("/products/bacon-egg");

  const search = page.getByRole("searchbox", { name: "Search the menu" });
  await search.fill("chicken");
  await search.press("Enter");

  await expect(page).toHaveURL("/?q=chicken");
  await expect(page.getByRole("heading", { name: "Menu" })).toBeVisible();
  await expect(productCards(page)).toHaveCount(1);
  await expect(search).toHaveValue("chicken");
});
