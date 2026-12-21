import { test, expect } from "./fixtures";

/**
 * Navigation og klik-flows. Byg selv-kortene testes med RIGTIGE klik som
 * regression for analytics-hændelsen 2026-08-05, hvor Umamis link-interception
 * gjorde alle samme-fane-links døde. Navigation må aldrig afhænge af analytics.
 */

test.describe("forsiden", () => {
  test("header-nav springer til sektionerne", async ({ page, isMobile }) => {
    test.skip(isMobile, "Nav-links er bevidst skjult på mobil (kun logo, menu og testen)");
    await page.goto("/");
    for (const [label, id] of [
      ["Om mig", "om-mig"],
      ["Kontakt", "kontakt"],
    ] as const) {
      await page.getByRole("banner").getByRole("navigation").getByRole("link", { name: label }).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`[id="${id}"]`)).toBeInViewport();
    }
  });

  test("header-nav: Trappen peger på /trappen", async ({ page, isMobile }) => {
    test.skip(isMobile, "Nav-links er bevidst skjult på mobil");
    await page.goto("/");
    await page.getByRole("banner").getByRole("navigation").getByRole("link", { name: "Trappen" }).click();
    await expect(page).toHaveURL(/\/trappen$/);
    await expect(page.locator("h1")).toBeVisible();
  });

  test("header-nav: Ydelser peger på ydelses-hub'en", async ({ page, isMobile }) => {
    test.skip(isMobile, "Nav-links er bevidst skjult på mobil");
    await page.goto("/");
    await page.getByRole("banner").getByRole("navigation").getByRole("link", { name: "Ydelser" }).click();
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
    await expect(page.getByRole("banner").getByRole("link", { name: /Find jeres tidsrøvere/ })).toBeVisible();
    for (const id of ["top", "derfor", "metode", "bevis", "byg-selv", "om-mig", "kontakt"]) {
      await expect(page.locator(`[id="${id}"]`)).toBeAttached();
    }
  });

  test("toppen: testen er den primære handling, og mødet er et link til Calendly", async ({ page }) => {
    await page.goto("/");
    const test_ = page.locator('#top a[href="/tjek"]').first();
    await expect(test_).toContainText(/Få overblik over jeres tidsrøvere/);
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

  test("header: knappen til testen fører til /tjek", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("banner").getByRole("link", { name: /Find jeres tidsrøvere/ }).click();
    await expect(page).toHaveURL(/\/tjek$/);
    await expect(page.locator("h1")).toBeVisible();
  });
});

test.describe("ai-innovationsdag-universet", () => {
  test("landing -> idékatalog -> tilbage via undermenuen", async ({ page }) => {
    await page.goto("/ai-innovationsdag");
    await page.getByRole("link", { name: /Se idékataloget/i }).first().click();
    await expect(page).toHaveURL(/\/ai-innovationsdag\/ideer$/);
    const undermenu = page.getByRole("navigation", { name: "AI-innovationsdag" });
    await expect(undermenu.getByRole("link", { name: "Idékatalog" })).toHaveAttribute("aria-current", "page");
    await undermenu.getByRole("link", { name: "AI-innovationsdag", exact: true }).click();
    await expect(page).toHaveURL(/\/ai-innovationsdag$/);
  });

  test("innovationsdag-siderne har fælles header og afslutning", async ({ page }) => {
    for (const sti of ["/ai-innovationsdag", "/ai-innovationsdag/ideer", "/ai-innovationsdag/guide"]) {
      await page.goto(sti);
      await expect(page.getByRole("banner").getByRole("link", { name: /Find jeres tidsrøvere/ })).toBeVisible();
      await expect(page.locator('#naeste-skridt a[href="/tjek"]')).toBeVisible();
    }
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

test.describe("sitet hænger sammen", () => {
  const sider = [
    "/trappen",
    "/tilskud",
    "/ai-tjek",
    "/field-notes/vibe-coding-guide",
    "/field-notes/hands-on-copilot-training",
    "/field-notes/anthropic-sales-playbook",
    "/brancher/landinspektorer",
    "/cases/kundeservice-syv-indbakker",
    "/cases/bestilling-og-reklamation",
  ];
  for (const sti of sider) {
    test(`${sti} slutter med vejen til testen`, async ({ page }) => {
      await page.goto(sti);
      await expect(page.locator('#naeste-skridt a[href="/tjek"]')).toBeVisible();
      await expect(page.locator('#naeste-skridt a[href*="calendly.com"]')).toBeVisible();
    });
  }

  test("footeren når alle offentlige indgange", async ({ page }) => {
    await page.goto("/");
    const footer = page.getByRole("contentinfo");
    for (const href of [
      "/trappen",
      "/tjek",
      "/ydelser",
      "/ai-tjek",
      "/tilskud",
      "/ai-innovationsdag",
      "/ai-innovationsdag/ideer",
      "/field-notes/vibe-coding-guide",
      "/field-notes/hands-on-copilot-training",
      "/field-notes/anthropic-sales-playbook",
    ]) {
      await expect(footer.locator(`a[href="${href}"]`).first()).toBeVisible();
    }
  });

  test("de skjulte branchesider er ikke linket fra offentlige sider", async ({ page }) => {
    const skjulte = ["/field-notes/ai-i-", "/field-notes/ai-paa-tegnestuen", "/brancher/"];
    for (const sti of ["/", "/trappen", "/ydelser", "/tjek", "/tilskud", "/ai-tjek", "/ai-innovationsdag"]) {
      await page.goto(sti);
      const hrefs = await page.locator("a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href") ?? ""));
      for (const h of hrefs) {
        for (const s of skjulte) expect(h, `${sti} linker til ${h}`).not.toContain(s);
      }
    }
  });

  test("/trappen linker fra hvert trin til det, der hjælper", async ({ page }) => {
    await page.goto("/trappen");
    for (const href of ["/ai-innovationsdag/ideer", "/field-notes/hands-on-copilot-training", "/ydelser#moduler", "/trappen#kvalitet"]) {
      await expect(page.locator(`article a[href="${href}"]`).first()).toBeVisible();
    }
    await expect(page.locator("#kvalitet")).toBeVisible();
  });
});

test("forsidens cases linker til de uddybede cases, og de har ingen kundenavne", async ({ page }) => {
  await page.goto("/");
  await page.locator('#bevis a[href="/cases/kundeservice-syv-indbakker"]').click();
  await expect(page).toHaveURL(/\/cases\/kundeservice-syv-indbakker$/);
  await expect(page.locator("h1")).toBeVisible();
  for (const sti of ["/", "/ydelser", "/trappen", "/cases/kundeservice-syv-indbakker", "/cases/bestilling-og-reklamation"]) {
    await page.goto(sti);
    const html = await page.content();
    expect(html, `${sti} nævner en kunde ved navn`).not.toMatch(/JUC|Audiovox|WePlan/);
  }
});
