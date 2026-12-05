import { expect, test, type Page } from "@playwright/test";

const productCards = (page: Page) => page.getByRole("main").getByRole("listitem");
const searchBox = (page: Page) =>
  page.getByRole("searchbox", { name: "Search the menu" });

test("filters the menu as you type on the home page", async ({ page }) => {
  await page.goto("/");
  await expect(productCards(page)).toHaveCount(6);

  await searchBox(page).pressSequentially("fries", { delay: 30 });

  await expect(page).toHaveURL("/?q=fries");
  await expect(searchBox(page)).toHaveValue("fries");
  await expect(productCards(page)).toHaveCount(1);
  await expect(page.getByRole("link", { name: /Fries with Ketchup/ })).toBeVisible();
});

test("clearing the field restores the full menu without pressing Enter", async ({
  page,
}) => {
  await page.goto("/?q=fries");
  await expect(productCards(page)).toHaveCount(1);

  await searchBox(page).clear();

  await expect(page).toHaveURL("/");
  await expect(productCards(page)).toHaveCount(6);
});

test("a shared search link is filtered in the server-rendered HTML", async ({
  request,
}) => {
  // The full menu is in the page data for client filtering; only matches are rendered.
  const html = await (await request.get("/?q=chicken")).text();
  expect(html).toContain('href="/products/chicken-burger"');
  expect(html).not.toContain('href="/products/black-burger"');
});

test("searching from another page lands on the filtered menu", async ({ page }) => {
  await page.goto("/products/bacon-egg");

  await searchBox(page).fill("chicken");
  await searchBox(page).press("Enter");

  await expect(page).toHaveURL("/?q=chicken");
  await expect(page.getByRole("heading", { name: "Menu" })).toBeVisible();
  await expect(productCards(page)).toHaveCount(1);
  await expect(searchBox(page)).toHaveValue("chicken");
});
