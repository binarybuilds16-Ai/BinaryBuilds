import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { products, safeUrl } from "../src/data/products";
import { nav, more } from "../src/data/site";
test("desktop, discovery, all products and history", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("/");
  await page.getByText("Discover Our Story").click();
  await expect(page.locator("#story")).toBeInViewport();
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.getByText("Explore Our Products").click();
  await expect(page).toHaveURL(/products$/);
  for (const p of products) {
    await page
      .getByRole("link", { name: "Learn more about " + p.name, exact: true })
      .click();
    await expect(page.locator("h1")).toHaveText(p.name);
    await expect(page.locator("main li")).toHaveCount(p.features.length);
    await expect(page.locator("main .concept")).toBeVisible();
    await expect(page.getByText("Launch Product")).toHaveCount(0);
    await page.getByText("All products", { exact: true }).click();
  }
  await page
    .getByRole("navigation", { name: "Main" })
    .getByRole("link", { name: "Team" })
    .click();
  await expect(page.locator("main .founder")).toHaveCount(2);
  await expect(page.locator(".avatar svg")).toHaveCount(2);
  expect(errors).toEqual([]);
});
test("mobile keyboard navigation and system / persisted themes", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByLabel("Switch to dark theme").click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const open = page.getByLabel("Open menu");
  await open.click();
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await open.click();
  await page.getByRole("dialog").getByText("About").click();
  await expect(page.locator("h1")).toHaveText("The studio");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
test("contact draft and invalid routes", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/contact");
  await page.getByText("Just write a message").click();
  const copy = page.getByText("Copy message");
  await expect(copy).toBeDisabled();
  await page.locator("textarea").fill("Hello");
  await copy.click();
  await expect(page.getByRole("status")).toContainText("Nothing was sent");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "Hello",
  );
  for (const path of ["/unknown", "/products/unknown"]) {
    await page.goto(path);
    await expect(page.locator("h1")).toContainText("404");
  }
});
test("URL guard", () => {
  for (const url of [
    "javascript:alert(1)",
    "http://example.com",
    "/path",
    "",
    undefined,
  ])
    expect(safeUrl(url)).toBeUndefined();
  expect(safeUrl("https://example.com")).toBe("https://example.com/");
});
test("routes, metadata and overflow", async ({ page }) => {
  for (const [path] of [...nav, ...more]) {
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page).toHaveTitle(/Binary Builds/);
    await expect(
      page.locator('script[type="application/ld+json"]'),
    ).toHaveCount(1);
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 830 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        path,
      ).toBe(width);
    }
  }
});
for (const colorScheme of ["light", "dark"] as const)
  test("axe home " + colorScheme, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto("/");
    await page.locator("h1").waitFor();
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(violations.map((x) => [x.id, x.nodes.map((n) => n.target)])).toEqual(
      [],
    );
  });
test("portfolio layouts and accessible product actions", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "List view" }).click();
  await expect(page.locator(".compact .card")).toHaveCount(4);
  await page.getByRole("button", { name: "Grid view" }).click();
  await expect(page.locator(".showcase .art").first()).toBeVisible();
  await page.getByRole("link", { name: "Learn more about FlowCalc" }).click();
  await expect(page).toHaveURL(/products\/flowcalc$/);
});
test("interactive 3D canvas, scrolling and reduced motion", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = WebGL2RenderingContext.prototype.drawArrays;
    WebGL2RenderingContext.prototype.drawArrays = function (...args) {
      const el = this.canvas as HTMLCanvasElement;
      el.dataset.frames = String(Number(el.dataset.frames ?? 0) + 1);
      original.apply(this, args);
    };
  });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const spin = page.getByRole("button", { name: "Rotate the 3D logo" });
  await expect(spin).toBeVisible();
  const canvas = page.locator(".monogram canvas");
  const frames = async () => Number(await canvas.getAttribute("data-frames"));
  await expect.poll(frames).toBeGreaterThan(4);
  const before = await frames();
  await spin.click();
  await expect.poll(frames).toBeGreaterThan(before);
  const second = await frames();
  await page.mouse.wheel(0, 300);
  await expect.poll(frames).toBeGreaterThan(second);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(spin).toBeHidden();
});
test("3D gallery, supplied marks, studio interactions and fonts", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const [selector, font] of [
    ["h1", "Fraunces"],
    ["body", "Plus Jakarta Sans"],
    [".eyebrow", "IBM Plex Mono"],
  ]) {
    expect(
      await page
        .locator(selector)
        .first()
        .evaluate((el) => getComputedStyle(el).fontFamily),
    ).toContain(font);
  }
  await page.getByRole("button", { name: "3D view" }).click();
  await page.getByRole("button", { name: "Next product" }).click();
  await expect(page.locator(".viewer h3")).toHaveText("ResumeCraft AI");
  await page.getByRole("button", { name: "Separate layers" }).click();
  await expect(page.locator(".exploded")).toBeVisible();
  await page.locator(".dragZone").press("ArrowRight");
  await expect(page.locator(".inspector")).toHaveCSS("--turn", "12deg");
  await page.getByLabel("Reset product view").click();
  await expect(page.locator(".exploded")).toHaveCount(0);
  await page.getByRole("button", { name: "RegIntel" }).click();
  await expect(page.locator(".viewer .orbit img")).toBeVisible();
  await page.locator("summary").first().click();
  await expect(page.locator("details[open] p")).toBeVisible();
  await page.getByRole("button", { name: /02.*Build/ }).click();
  await expect(page.locator(".phase1")).toBeVisible();
});
test("mobile 3D browsing and product details", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/products");
  await page.getByRole("button", { name: "3D view" }).click();
  for (const p of products) {
    await page.getByRole("button", { name: p.name, exact: true }).click();
    await expect(page.locator(".viewer h3")).toHaveText(p.name);
    await expect(page.locator(".inspector")).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(360);
    if (p.logo)
      await expect
        .poll(() =>
          page
            .locator(".viewer .art img")
            .first()
            .evaluate((el) => (el as HTMLImageElement).naturalWidth),
        )
        .toBeGreaterThan(0);
  }
  await page.locator(".viewer a").click();
  await page.getByRole("button", { name: "Separate layers" }).click();
  await expect(page.locator(".detail .exploded")).toBeVisible();
});

for (const mobile of [false, true]) {
  test(
    "App building scrollytelling sequence " +
      (mobile ? "mobile reduced motion" : "desktop"),
    async ({ page }) => {
      await page.setViewportSize(
        mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      );
      await page.emulateMedia({
        reducedMotion: mobile ? "reduce" : "no-preference",
        colorScheme: mobile ? "light" : "dark",
      });
      await page.goto("/");
      const stage = page.locator(".sequence .hero");
      const scrollToRatio = async (ratio: number) => {
        await page.evaluate((r) => {
          const seq = document.querySelector<HTMLElement>(".sequence")!;
          const hero = document.querySelector<HTMLElement>(".hero")!;
          const top =
            seq.offsetTop - parseFloat(getComputedStyle(hero).top || "0");
          window.scrollTo({
            behavior: "instant",
            top: top + (seq.offsetHeight - hero.offsetHeight) * r,
          });
        }, ratio);
      };

      if (!mobile) {
        await scrollToRatio(0.265);
        await expect(stage).toHaveCSS("--edge", "1");
        expect((await stage.boundingBox())!.y).toBeCloseTo(80, 0);
        await scrollToRatio(0.38);
      } else {
        await page.locator(".sceneStep").click();
      }

      await expect(
        page.getByRole("heading", { name: "We build apps." }),
      ).toBeVisible();
      await expect(page.locator(".builderFrame")).not.toHaveAttribute(
        "inert",
        "",
      );

      if (!mobile) await scrollToRatio(0.67);
      else await page.locator(".sceneStep").click();
      await expect(
        page.getByRole("heading", { name: "Built to ship." }),
      ).toBeVisible();

      if (!mobile) await scrollToRatio(0.92);
      else await page.locator(".sceneStep").click();
      await expect(
        page.getByRole("heading", { name: "Pick your build." }),
      ).toBeVisible();

      await page.getByRole("button", { name: "AI Platforms" }).click();
      await expect(page.locator(".builderHeroCard h3")).toHaveText(
        "Practical language & workflow tools",
      );

      await page.getByRole("button", { name: "Back to studio" }).click();
      await expect(stage).toHaveCSS("--logo", "1");
      await expect(page.locator(".builderFrame")).toHaveAttribute("inert", "");
      await expect(stage).toHaveCSS("--device", "0");
      await expect
        .poll(() => page.evaluate(() => window.scrollY))
        .toBeLessThan(3);

      await page.locator(".sceneStep").click();
      await expect(
        page.getByRole("heading", { name: "We build apps." }),
      ).toBeVisible();
    },
  );
}
test("client brief, editing, privacy and WhatsApp chooser", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/contact");
  await page.getByText("Continue", { exact: true }).click();
  await expect(page.getByText("What are you building?")).toBeVisible();
  await page.getByLabel("Website", { exact: true }).check();
  await page.locator("textarea").fill("Book a consultation & get an estimate");
  await page.getByText("Continue", { exact: true }).click();
  await page.getByText("Bookings", { exact: true }).click();
  await page.getByText("Flexible", { exact: true }).click();
  await page.getByLabel(/Estimated budget/).fill("₹50,000");
  await page.getByText("Review brief").click();
  await expect(page.locator(".summary")).toContainText("Bookings");
  await expect(page.locator(".summary")).toContainText("₹50,000");
  await expect(page.locator(".summary")).toContainText("Flexible");
  const send = page.getByRole("button", { name: /WhatsApp/ });
  await expect(send).toBeDisabled();
  await page.getByRole("checkbox").check();
  await expect(send).toBeEnabled();
  await page.getByLabel(/Your name/).fill("Example");
  await expect(send).toBeDisabled();
  await page.getByText("Copy brief").click();
  await expect(page.getByRole("status")).toContainText("Nothing was sent");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    await page.locator(".summary").textContent(),
  );
  await page.getByRole("checkbox").check();
  await page.evaluate(() => {
    window.open = (url) => {
      document.body.dataset.destination = String(url);
      return null;
    };
  });
  await send.click();
  const url = new URL(
    (await page.locator("body").getAttribute("data-destination"))!,
  );
  expect(url.origin).toBe("https://wa.me");
  expect(url.searchParams.get("text")).toBe(
    await page.locator(".summary").textContent(),
  );
  await page.getByText("Edit", { exact: true }).click();
  await expect(page.getByLabel(/Estimated budget/)).toHaveValue("₹50,000");
  await page.getByText("Back", { exact: true }).click();
  await page.getByLabel("Mobile app", { exact: true }).check();
  await page.getByText("Continue", { exact: true }).click();
  await expect(page.getByText("Android", { exact: true })).toBeVisible();
  await page.getByText("Review brief").click();
  await expect(page.locator(".summary")).not.toContainText("Bookings");
  await expect(send).toBeDisabled();
});
