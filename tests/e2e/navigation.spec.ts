import { test, expect } from "./fixtures";

/**
 * Navigation og klik-flows. Byg selv-kortene testes med RIGTIGE klik som
 * regression for analytics-hændelsen 2026-08-05, hvor Umamis link-interception
 * gjorde alle samme-fane-links døde. Navigation må aldrig afhænge af analytics.
 */

test.describe("forsiden", () => {
  test("header-nav springer til sektionerne", async ({ page, isMobile }) => {
    test.skip(isMobile, "Nav-links er bevidst skjult på mobil (kun logo + Find jeres trin)");
    await page.goto("/");
    for (const [label, id] of [
      ["Om mig", "om-mig"],
      ["Kontakt", "kontakt"],
    ] as const) {
      await page.getByRole("navigation").getByRole("link", { name: label }).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`[id="${id}"]`)).toBeInViewport();
    }
  });

  test("header-nav: Trappen peger på /trappen", async ({ page, isMobile }) => {
    test.skip(isMobile, "Nav-links er bevidst skjult på mobil");
    await page.goto("/");
    await page.getByRole("navigation").getByRole("link", { name: "Trappen" }).click();
    await expect(page).toHaveURL(/\/trappen$/);
    await expect(page.locator("h1")).toBeVisible();
  });

  test("header-nav: Ydelser peger på ydelses-hub'en", async ({ page, isMobile }) => {
    test.skip(isMobile, "Nav-links er bevidst skjult på mobil");
    await page.goto("/");
    await page.getByRole("navigation").getByRole("link", { name: "Ydelser" }).click();
    await expect(page).toHaveURL(/\/ydelser$/);
    await expect(page.locator("h1")).toBeVisible();
  });

  const cards = [
    { name: /Vælg det rigtige værktøj/, url: "/field-notes/vibe-coding-guide" },
    { name: /Find ud af hvad I skal bygge/, url: "/ai-innovationsdag/ideer" },
    { name: /Byg det sammen på én dag/, url: "/ai-innovationsdag" },
  ];
  for (const card of cards) {
    test(`Byg selv-kort "${card.url}" navigerer ved klik`, async ({ page }) => {
      await page.goto("/#byg-selv");
      await page.getByRole("link", { name: card.name }).click();
      await expect(page).toHaveURL(new RegExp(`${card.url.replace(/\//g, "\\/")}$`));
      await expect(page.locator("h1")).toBeVisible();
    });
  }

  test("mobil: nav er skjult, men testen og alle afsnit er der", async ({ page, isMobile }) => {
    test.skip(!isMobile, "kun relevant på mobil-viewport");
    await page.goto("/");
    await expect(page.locator("header nav")).toBeHidden();
    await expect(page.getByRole("banner").getByRole("link", { name: /Find jeres trin/ })).toBeVisible();
    for (const id of ["top", "derfor", "metode", "bevis", "byg-selv", "om-mig", "kontakt"]) {
      await expect(page.locator(`[id="${id}"]`)).toBeAttached();
    }
  });

  test("toppen: testen er den primære handling, og mødet er et link til Calendly", async ({ page }) => {
    await page.goto("/");
    const test_ = page.locator('#top a[href="/tjek"]').first();
    await expect(test_).toContainText(/Find jeres trin/);
    const moede = page.locator('#top a[href*="calendly.com"]').first();
    await expect(moede).toHaveAttribute("target", "_blank");
    await expect(moede).toHaveAttribute("rel", /noopener/);
  });

  test("trappen: man kan vælge et trin og se opgaven på det trin", async ({ page }) => {
    await page.goto("/");
    const trin1 = page.locator("#top").getByRole("button", { name: /Vi spørger den/ });
    await expect(trin1).toHaveAttribute("aria-pressed", "false");
    await trin1.click();
    await expect(trin1).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#top")).toContainText("Næste uge forklarer man det hele igen");
  });

  test("header: Find jeres trin fører til testen", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("banner").getByRole("link", { name: /Find jeres trin/ }).click();
    await expect(page).toHaveURL(/\/tjek$/);
    await expect(page.locator("h1")).toBeVisible();
  });
});

test.describe("ai-innovationsdag-universet", () => {
  test("landing -> idékatalog -> tilbage via topbar-logo", async ({ page }) => {
    await page.goto("/ai-innovationsdag");
    await page.getByRole("link", { name: /Se idékataloget/i }).first().click();
    await expect(page).toHaveURL(/\/ai-innovationsdag\/ideer$/);
    await page.getByRole("link", { name: "SpAIke" }).first().click();
    await expect(page).toHaveURL(/\/ai-innovationsdag$/);
  });

  test("landing linker til guiden, og guiden loader", async ({ page }) => {
    await page.goto("/ai-innovationsdag");
    await page.locator('a[href="/ai-innovationsdag/guide"]').first().click();
    await expect(page).toHaveURL(/\/ai-innovationsdag\/guide$/);
    await expect(page.locator("h1")).toBeVisible();
  });

  test("kontakt-sektionen har Calendly + mailto", async ({ page }) => {
    await page.goto("/ai-innovationsdag#kontakt");
    const kontakt = page.locator("#kontakt");
    await expect(kontakt.locator('a[href*="calendly.com"]').first()).toBeVisible();
    await expect(kontakt.locator('a[href^="mailto:"]').first()).toBeVisible();
  });
});

test.describe("field notes", () => {
  test("vibe coding-guiden krydslinker til innovationsdag-universet", async ({ page }) => {
    await page.goto("/field-notes/vibe-coding-guide");
    await page.locator('a[href="/ai-innovationsdag/ideer"]').first().click();
    await expect(page).toHaveURL(/\/ai-innovationsdag\/ideer$/);
  });
});
