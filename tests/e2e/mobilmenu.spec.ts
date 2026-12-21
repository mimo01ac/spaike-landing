import { test, expect } from "./fixtures";

/** Under 1024 px er den vandrette menu skjult; mobilmenuen skal give de samme veje. */
test("mobil: menuen giver adgang til ydelser, cases, om mig og kontakt", async ({ page, isMobile }) => {
  test.skip(!isMobile, "kun relevant på mobil-viewport");
  await page.goto("/");
  const knap = page.getByRole("banner").getByRole("button", { name: "Menu" });
  await expect(knap).toHaveAttribute("aria-expanded", "false");
  await knap.click();
  const menu = page.getByRole("navigation", { name: "Menu" });
  for (const [tekst, href] of [
    ["Ydelser og priser", "/ydelser"],
    ["Kundecases", "/#bevis"],
    ["Om mig", "/#om-mig"],
    ["Kontakt", "/#kontakt"],
  ] as const) {
    await expect(menu.getByRole("link", { name: tekst })).toHaveAttribute("href", href);
  }
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await knap.click();
  await menu.getByRole("link", { name: "Ydelser og priser" }).click();
  await expect(page).toHaveURL(/\/ydelser$/);
});

test("kontaktformularen har feltnavne, der er koblet til felterne", async ({ page }) => {
  await page.goto("/#kontakt");
  await expect(page.getByLabel("Navn", { exact: true })).toHaveAttribute("type", "text");
  await expect(page.getByLabel("E-mail", { exact: true })).toHaveAttribute("type", "email");
  await expect(page.getByLabel("Hvad går I og bøvler med?")).toBeVisible();
});
