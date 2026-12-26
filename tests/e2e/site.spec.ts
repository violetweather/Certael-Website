import { publishedVersion } from "../../src/data/site";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = [
  "", "core/", "agent/", "engines/", "engines/godot/", "engines/unity/", "engines/unreal/",
  "get-started/", "changelog/", "security/", "status/", "docs/", "docs/installation/",
  "docs/platform-upgrade/", "docs/console-auth0/", "docs/evidence-and-cases/", "docs/unreal-blueprints/",
  "docs/typescript-server/", "docs/wasm-rules/", "docs/multi-region/",
];

const translatedHomes = ["es/", "fr/", "de/", "pt-br/", "it/", "pl/", "ru/"];

for (const route of translatedHomes) {
  test(`${route} homepage is translated and accessible`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator("main h1")).toBeVisible();
    const lang = await page.locator("html").getAttribute("lang");
    expect(lang?.toLowerCase()).toBe(route.replace("/", ""));
    const results = await new AxeBuilder({ page }).disableRules(["color-contrast"]).analyze();
    expect(results.violations.filter((violation) => ["serious", "critical"].includes(violation.impact ?? ""))).toEqual([]);
  });
}

test("footer links every translated homepage", async ({ page }) => {
  await page.goto("");
  const languages = page.locator("footer .language-links a");
  await expect(languages).toHaveCount(8);
  await page.getByRole("link", { name: "Español" }).click();
  await expect(page.locator("main h1")).toContainText("La autoridad del servidor");
});

for (const route of routes) {
  test(`${route || "home"} renders without serious accessibility violations`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator("main h1")).toBeVisible();
    const results = await new AxeBuilder({ page }).disableRules(["color-contrast"]).analyze();
    expect(results.violations.filter((violation) => ["serious", "critical"].includes(violation.impact ?? ""))).toEqual([]);
  });
}

test("setup selector changes the generated guide", async ({ page }) => {
  await page.goto("get-started/");
  await expect(page.locator(".setup-builder[data-hydrated=true]")).toBeVisible();
  await page.selectOption("select", "unity");
  await page.getByRole("button", { name: "Core + Agent" }).click();
  await expect(page.getByRole("heading", { name: /certael-unity/i })).toBeVisible();
  await expect(page.getByText(/register the game's signed public trust material/)).toBeVisible();
});

test("documentation search filters guides and exposes an empty state", async ({ page }) => {
  await page.goto("docs/");
  const search = page.getByRole("searchbox", { name: "Search documentation" });
  await expect(search).toBeVisible();
  await search.fill("Auth0");
  await expect(page.getByRole("link", { name: /Console access with Auth0/ })).toBeVisible();
  await expect(page.getByText("1 guide shown")).toBeVisible();
  await search.fill("Blueprints");
  await expect(page.getByRole("link", { name: /Unreal Blueprint integration/ })).toBeVisible();
  await search.fill("nothing-matches-this-query");
  await expect(page.getByRole("heading", { name: "No matching guides" })).toBeVisible();
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(page.getByText("16 guides shown")).toBeVisible();
});

test("mobile navigation and documentation index stay readable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("");
  await page.locator(".mobile-menu summary").click();
  const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(mobileNav).toBeVisible();
  await expect(mobileNav).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");

  await page.goto("docs/core-quickstart/");
  const index = page.locator(".docs-mobile-index");
  await expect(index).toBeVisible();
  await expect(index).not.toHaveAttribute("open", "");
  await expect(page.getByRole("heading", { name: "Core quickstart" })).toBeVisible();
  await index.locator("summary").click();
  await expect(index.getByRole("link", { name: "Unreal Blueprint integration" })).toBeVisible();
});

test("installation offers the verified Core and Agent pair", async ({ page }) => {
  await page.goto("get-started/");
  const setupGuide = page.getByRole("link", { name: "extract both layers of Setup 1.0.0" });
  await expect(setupGuide).toHaveAttribute("href", /docs\/installation\/#extract-setup$/);
  const cards = page.locator("#agent .release-card");
  await expect(cards).toHaveCount(2);
  for (const [name, repository] of [["Core", "Certael"], ["Agent", "Certael-Agent"]] as const) {
    const card = cards.filter({ hasText: "Certael " + name });
    await expect(card.locator(".release-tag")).toHaveText(publishedVersion);
    await expect(card.getByRole("link", { name: "View release" })).toHaveAttribute(
      "href", "https://github.com/violetweather/" + repository + "/releases/tag/" + publishedVersion,
    );
  }
});

test("changelog exposes every change category and both products", async ({ page }) => {
  await page.goto("changelog/");
  await expect(page.locator(".changelog-columns")).toBeVisible();
  await expect(page.locator("#core-releases")).toBeVisible();
  await expect(page.locator("#agent-releases")).toBeVisible();
  await expect(page.locator("#core-releases").getByRole("heading", { name: "v0.3.0-alpha.2" })).toBeVisible();
  await expect(page.locator("#agent-releases").getByRole("heading", { name: "v0.3.0-alpha.3" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "v1.0.0", exact: true })).toHaveCount(2);
  await expect(page.getByRole("heading", { name: "v0.5.0-alpha.1" })).toHaveCount(2);
  await expect(page.getByRole("heading", { name: "v0.2.0-alpha.1" })).toHaveCount(2);
  await expect(page.getByRole("heading", { name: "Implemented" }).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "Fixes" }).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "Breaking changes" }).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "Migration" }).first()).toBeVisible();
  await expect(page.getByText("Tag only").first()).toBeVisible();
});

test("Agent guide covers current Windows and launch-bundle recovery", async ({ page }) => {
  await page.goto("agent/");
  const recovery = page.getByRole("img", { name: /Agent Recovery showing version 0.5.0-alpha.1/ });
  await recovery.scrollIntoViewIfNeeded();
  await expect.poll(() => recovery.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expect(page.getByRole("heading", { name: "Diagnose the actual boundary." })).toBeVisible();
  await expect(page.getByText(/PowerShell environment-clearing wrapper is no longer required/)).toBeVisible();
  await expect(page.getByText(/signed policy field 2, signed launch grant field 3/)).toBeVisible();
  await expect(page.getByText(/canonical protobuf omits a zero timestamp/)).toBeVisible();
});

test("reduced motion renders the hero and sections without animation", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4321/Certael-Website/");
  for (const selector of [".hero-copy", ".console-gallery", ".bento-cell"]) {
    const element = page.locator(selector).first();
    await expect(element).toBeVisible();
    await expect(element).toHaveCSS("animation-name", "none");
    await expect(element).toHaveCSS("opacity", "1");
  }
  await context.close();
});

test("homepage pairs the game landscape with a real console screenshot and one primary action", async ({ page }) => {
  await page.goto("");
  await expect(page.locator(".console-gallery #capture-0 img")).toHaveAttribute("alt", /operator console/i);
  await expect(page.locator(".hero .button.primary")).toHaveCount(1);
  await expect(page.locator("main")).not.toContainText("—");
});

test("theme toggle switches themes, persists, and follows the system until used", async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: "dark" });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4321/Certael-Website/");
  const html = page.locator("html");
  await expect(html).not.toHaveAttribute("data-theme", /.+/);
  const darkBackground = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);

  const toggle = page.locator("header .theme-toggle");
  await expect(toggle).toHaveAttribute("aria-label", "Switch to light theme");
  await toggle.click();
  await expect(html).toHaveAttribute("data-theme", "light");
  await expect(toggle).toHaveAttribute("aria-label", "Switch to dark theme");
  const lightBackground = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(lightBackground).not.toBe(darkBackground);
  expect(await page.evaluate(() => localStorage.getItem("certael-theme"))).toBe("light");

  // The stored choice is applied by the inline head script, before the first paint of the next page.
  await page.goto("http://127.0.0.1:4321/Certael-Website/docs/");
  await expect(html).toHaveAttribute("data-theme", "light");
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(lightBackground);
  const headScript = await page.evaluate(() => document.head.querySelector("script")?.textContent ?? "");
  expect(headScript).toContain("certael-theme");

  await page.locator("header .theme-toggle").click();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await context.close();
});

test("theme follows prefers-color-scheme without a stored choice", async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: "light" });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4321/Certael-Website/");
  await expect(page.locator("header .theme-toggle")).toHaveAttribute("aria-label", "Switch to dark theme");
  const scheme = await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme);
  expect(scheme).toContain("light");
  await context.close();
});

test("reduced motion keeps the canvas effect off and shows the plain screenshot", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  const effectRequests: string[] = [];
  page.on("request", (request) => { if (request.url().includes("DecryptRevealVanilla")) effectRequests.push(request.url()); });
  await page.goto("http://127.0.0.1:4321/Certael-Website/", { waitUntil: "load" });
  await page.locator("[data-decrypt]").scrollIntoViewIfNeeded();
  await page.waitForTimeout(3000);
  const stage = page.locator("[data-decrypt]");
  await expect(stage.locator("canvas")).toHaveCount(0);
  await expect(stage.locator("img")).toBeVisible();
  await expect(page.locator(".stage-frame")).toHaveCSS("animation-name", "none");
  expect(effectRequests).toEqual([]);
  await context.close();
});

test("canvas effect code loads only after the page has loaded and never covers text", async ({ page }) => {
  await page.goto("", { waitUntil: "load" });
  // Only the hero art should be requested eagerly. Scroll to the console to start the effect.
  await expect(page.locator(".hero .landscape")).toHaveAttribute("fetchpriority", "high");
  await expect(page.locator("[data-decrypt] img")).toHaveAttribute("loading", "lazy");
  await page.locator("[data-decrypt]").scrollIntoViewIfNeeded();
  const webgl2 = await page.evaluate(() => Boolean(document.createElement("canvas").getContext("webgl2")));
  const stage = page.locator("[data-decrypt]");
  if (webgl2) {
    await expect(stage.locator("canvas")).toHaveCount(1, { timeout: 10_000 });
    const timing = await page.evaluate(() => {
      const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming;
      const effect = performance.getEntriesByType("resource").find((entry) => entry.name.includes("DecryptRevealVanilla"));
      return { loadEventStart: navigation.loadEventStart, effectStart: effect?.startTime ?? -1 };
    });
    expect(timing.effectStart).toBeGreaterThanOrEqual(timing.loadEventStart);
    const canvas = stage.locator("canvas");
    await expect(canvas).toHaveAttribute("aria-hidden", "true");
    await expect(canvas).toHaveCSS("pointer-events", "none");
  } else {
    await page.waitForTimeout(3000);
    await expect(stage.locator("canvas")).toHaveCount(0);
  }
  // Headline and copy stay real, selectable HTML outside the screenshot.
  await expect(page.locator(".hero h1")).toBeVisible();
  const overlaps = await page.evaluate(() => {
    const canvas = document.querySelector("[data-decrypt] canvas")?.getBoundingClientRect();
    const text = document.querySelector(".hero-copy")?.getBoundingClientRect();
    if (!canvas || !text) return false;
    return !(canvas.bottom <= text.top || canvas.top >= text.bottom || canvas.right <= text.left || canvas.left >= text.right);
  });
  expect(overlaps).toBe(false);
});

test("code tabs switch panels with the keyboard and expose a copy button", async ({ page }) => {
  await page.goto("agent/");
  const tablist = page.getByRole("tablist", { name: "Game registration command" });
  const windows = tablist.getByRole("tab", { name: "Windows, as Administrator" });
  const unix = tablist.getByRole("tab", { name: "Linux and macOS, as root" });
  await expect(windows).toHaveAttribute("aria-selected", "true");
  await windows.focus();
  await page.keyboard.press("ArrowRight");
  await expect(unix).toHaveAttribute("aria-selected", "true");
  await expect(unix).toBeFocused();
  await expect(page.getByRole("tabpanel").filter({ hasText: "sudo certael-agent register-game" })).toBeVisible();
  await expect(page.locator("#register [data-copy]")).toBeVisible();
});

test("mobile guide code and copy controls stay inside the page", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  for (const engine of ["godot", "unity", "unreal"]) {
    await page.goto(`engines/${engine}/`);
    const sample = page.locator("#session");
    await sample.scrollIntoViewIfNeeded();
    await expect(sample.locator("[data-copy]")).toBeInViewport({ ratio: 1 });
    expect(await sample.evaluate(el => el.getBoundingClientRect().right)).toBeLessThanOrEqual(320);
    if (engine === "godot") {
      await expect(page.locator("#download")).toContainText("CERTAEL_GODOT_OK");
      await expect(page.locator("#download")).toContainText("4.7 archive");
      const archive = `certael-godot-4.8-${publishedVersion}.zip`;
      await expect(page.locator("#download code").first()).toHaveText(archive);
      await expect(page.getByRole("link", { name: "Download for 4.8" })).toHaveAttribute("href", `https://github.com/violetweather/Certael/releases/download/${publishedVersion}/${archive}`);
    }
  }
});

test("engine shortcuts reach each corresponding guide", async ({ page }) => {
  await page.goto("");
  for (const engine of ["godot", "unity", "unreal"]) {
    await page.locator(`.engines .engine[href$="/engines/${engine}/"]`).click();
    await expect(page.locator("#download")).toBeVisible();
    await page.goBack();
  }
});

test("console gallery switches views, enlarges the selection and restores focus", async ({ page }) => {
  await page.goto("");
  const gallery = page.locator(".console-gallery");
  for (const [index, name] of ["Cases", "Economy", "Audit log"].entries()) {
    const choice = gallery.getByRole("button", { name, exact: true });
    await choice.click();
    await expect(choice).toHaveAttribute("aria-pressed", "true");
    await expect(gallery.locator(".screen-frame:visible")).toHaveCount(1);
    const selected = gallery.locator(`#capture-${index} img`);
    await expect(selected).toBeVisible();
    const zoom = gallery.getByRole("button", { name: "Enlarge screenshot" });
    await zoom.click();
    const dialog = gallery.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("img")).toHaveAttribute("alt", (await selected.getAttribute("alt"))!);
    await expect.poll(() => dialog.locator("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    await page.keyboard.press("Escape");
    await expect(zoom).toBeFocused();
  }
});

test("manual theme switches the Cases screenshot along with the page", async ({ page }) => {
  await page.goto("");
  const capture = page.locator("#capture-0 img");
  await capture.scrollIntoViewIfNeeded();
  const light = await page.locator(".theme-toggle").getAttribute("data-current") === "light";
  await page.locator(".theme-toggle").click();
  await expect.poll(() => capture.evaluate((img: HTMLImageElement) => img.currentSrc.includes("queue-light"))).toBe(!light);
});

test("direct upgrade covers both published starting versions and recovery", async ({ page }) => {
  await page.goto("get-started/");
  await page.getByRole("link", { name: "direct upgrade guide" }).click();
  await expect(page).toHaveURL(/\/Certael-Website\/docs\/platform-upgrade\/$/);
  const article = page.locator("article.docs-article");
  await expect(article.locator("h1")).toHaveText("Upgrade to Certael 1.0.0");
  for (const text of ["Core 0.5.0-alpha.1", "Agent 0.5.0-alpha.1", "journal stays at 028",
    "certael_schema_migrations", "previous 0.5.0-alpha.1", "Stop if an update is pending", "regular player", "swaps active and previous", "certaelctl doctor", "rollback-update", "certaelctl godot-content"]) {
    await expect(article).toContainText(text);
  }
  await expect(article).not.toContainText(/0\.4\.0-alpha\.[25]|unpublished preview/);
  await expect(article.getByRole("heading", { name: "Try the new integrity checks" })).toBeVisible();
  await page.goto("agent/");
  await page.getByRole("link", { name: "Agent 1.0.0 upgrade steps" }).click();
  await expect(page).toHaveURL(/\/Certael-Website\/docs\/platform-upgrade\/#agent$/);
  await expect(page.locator("article #agent")).toContainText("no pending version");
});
