import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const lang of ["vi", "en"]) {
  const path = lang === "vi" ? "./" : "en/";
  test(`${lang} accessible headings, controls and contrast`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: lang === "vi" ? "light" : "dark", reducedMotion: "reduce" });
    await page.goto(path);
    for (const summary of await page.locator("summary").all()) await summary.click();
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(violations.map(v => [v.id, v.nodes.map(n => n.target)])).toEqual([]);
  });
  for (const width of [320, 390, 768, 920, 1024, 1440]) {
    test(`${lang} layout, resources and downloads at ${width}px`, async ({ page, baseURL }, info) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("response", (r) => { if (r.status() >= 400) errors.push(r.url()); });
      page.on("requestfailed", (r) => errors.push(r.url()));
      await page.setViewportSize({ width, height: width > 768 ? 900 : 820 });
      await page.emulateMedia({ colorScheme: lang === "vi" ? "light" : "dark", reducedMotion: "reduce" });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator("h1")).toBeVisible();
      const base = new URL(baseURL!).pathname;
      const canonical = `https://uvie.pxtlabs.dev${base}${lang === "en" ? "en/" : ""}`;
      await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", canonical);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", canonical);
      await expect(page.locator('link[hreflang="en"]')).toHaveAttribute("href", `https://uvie.pxtlabs.dev${base}en/`);
      await expect(page.locator('link[hreflang="vi"]')).toHaveAttribute("href", `https://uvie.pxtlabs.dev${base}`);
      await expect(page.locator(".dark")).toHaveCount(lang === "vi" ? 0 : 1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      expect(await page.locator('a[href^="#"]').evaluateAll(links =>
        links.map(a => a.getAttribute("href")!.slice(1)).filter(id => !document.getElementById(id)))).toEqual([]);
      for (const [i, repo] of ["mac", "win", "linux"].entries()) {
        const link = page.locator("#download a").nth(i);
        const version = await link.locator("code").innerText();
        expect(version).toMatch(/^v\d+\.\d+\.\d+$/);
        const name = [`UVieMac-${version.slice(1)}-universal.dmg`, `uvie-win-${version.slice(1)}-x64-setup.exe`,
          "uvie-for-linux-x86_64.tar.gz"][i];
        await expect(link).toHaveAttribute("href", `https://github.com/uvie-project/uvie-${repo}/releases/download/${version}/${name}`);
      }
      if (width === 390 || width === 1440) {
        await page.screenshot({ path: info.outputPath("layout.png"), fullPage: true });
        await page.locator("#architecture").screenshot({ path: info.outputPath("architecture.png") });
      }
      for (const id of ["macos", "windows", "linux"]) {
        await page.locator(`#${id} summary`).click();
        await expect(page.locator(`#${id} .guide`)).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      }
      const settings = page.locator("#windows .settings");
      await expect(settings).toHaveAttribute("href", `${base}images/uvie-win-slint.png`);
      const image = settings.locator("img");
      await image.evaluate((img: HTMLImageElement) => img.decode());
      expect(await image.evaluate((img: HTMLImageElement) =>
        img.naturalWidth >= img.clientWidth * 2 &&
        Math.abs(img.clientHeight - img.clientWidth * img.naturalHeight / img.naturalWidth) < 2
      )).toBe(true);
      if (width === 390 || width === 1440) {
        await page.locator("#windows").screenshot({ path: info.outputPath("windows.png") });
      }
      await expect(page.locator('#windows a[href$=".zip"]')).toHaveCount(1);
      await expect(page.locator("#linux pre")).toHaveCount(2);
      expect(errors).toEqual([]);
    });
  }
  test(`${lang} engine trace distinguishes a replacement from a native space`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 780 });
    await page.goto(`${path}#architecture`);
    const trace = page.locator("#architecture figure");
    await expect(trace.locator("ol")).toContainText('Consume([Backspace(2), Text("ào")])');
    await expect(trace.locator(".trace-output strong")).toHaveText("chào");
    await trace.getByRole("button", { name: "Space" }).click();
    await expect(trace.locator("ol")).toContainText("Pass([])");
    expect(await trace.locator(".trace-output strong").textContent()).toBe("chào ");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await trace.getByRole("button", { name: "o", exact: true }).focus();
    await page.keyboard.press("Enter");
    await expect(trace.locator(".trace-output strong")).toHaveText("chao");
    await expect(trace.locator("button[aria-pressed=true]")).toHaveText("o");
  });
  test(`${lang} mobile menu, navigation, theme and language`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 760 });
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
    await page.goto(path);
    const menu = page.getByRole("button", { name: "Menu" });
    await menu.click();
    await expect(page.locator("nav")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await expect(page.locator("nav")).toBeHidden();
    await menu.click();
    await page.locator(".greeting").click();
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await menu.click();
    await page.setViewportSize({ width: 1050, height: 760 });
    await expect(menu).toBeHidden();
    await expect(page.locator("nav")).toHaveAttribute("data-open", "false");
    await page.setViewportSize({ width: 360, height: 760 });
    await expect(page.locator("nav")).toBeHidden();
    await menu.click();
    await page.locator("nav [href='#features']").click();
    await expect(page).toHaveURL(/#features$/);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.locator("nav")).toBeHidden();
    await page.locator(".nav-tools button:not(.menu-trigger)").click();
    await page.reload();
    await expect(page.locator("html")).toHaveClass(/dark/);
    await page.locator("a[hreflang]").click();
    await expect(page.locator("html")).toHaveAttribute("lang", lang === "vi" ? "en" : "vi");
    await expect(page.locator("html")).toHaveClass(/dark/);
  });
}

test("tones, replay, and denied clipboard", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: undefined });
  });
  await page.goto("./");
  await page.locator("figcaption button").click();
  await expect(page.locator(".machine text").first()).not.toHaveText("Xin chào!");
  await expect(page.locator(".machine text").first()).toHaveText("Xin chào!");
  for (const method of ["VNI", "Telex", "Simple Telex"]) {
    await page.getByRole("button", { name: method, exact: true }).click();
    const codes = method === "VNI" ? "012345" : "0sfrxj";
    for (const [i, word] of ["ma", "má", "mà", "mả", "mã", "mạ"].entries()) {
      await page.locator(".tone-options button").nth(i).click();
      await expect(page.locator(".specimen span")).toHaveText("ma" + (i ? codes[i] : ""));
      await expect(page.locator(".specimen em")).toHaveText(word);
    }
  }
  await page.locator("#linux summary").click();
  const copy = page.locator(".commands button").first();
  await copy.click();
  await expect(copy).toContainText("Chọn và sao chép");
  await expect(page.locator("pre").first()).toContainText("signed-by=");
});

test("direct links open the right instructions and copy plain commands", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (text: string) => { document.body.dataset.copied = text; } },
    });
  });
  await page.goto("en/#linux");
  await expect(page.locator("#linux .guide")).toBeVisible();
  await page.locator("#linux button").last().click();
  await expect(page.locator("body")).toHaveAttribute("data-copied",
    "tar -xzf uvie-for-linux-x86_64.tar.gz\ncd uvie-for-linux-x86_64 && ./install.sh");
  await page.goto("en/#windows");
  await expect(page.locator("#windows .guide")).toBeVisible();
});

test("static export remains useful without JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto("en/");
  await expect(page.locator("#architecture ol")).toContainText('Backspace(2), Text("ào")');
  await expect(page.locator("#download a")).toHaveCount(3);
  await page.locator("#linux summary").click();
  await expect(page.locator("#linux pre").first()).toBeVisible();
  await page.close();
});
