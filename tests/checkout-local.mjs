// Requires a running local Worker, Chrome and playwright-core on the Node path.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync, readdirSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright-core");
const site = "http://127.0.0.1:8787";
for (const file of readdirSync("dist/assets").filter((f) => f.endsWith(".js"))) {
  if (
    /Create local test order|guest1@example.invalid|ptk.local-order.v1|\/create-order/.test(
      readFileSync("dist/assets/" + file, "utf8"),
    )
  )
    throw Error("Local code in production build");
}
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const width of [390, 1366]) {
    const p = await browser.newPage({
      viewport: { width, height: 844 },
      isMobile: width === 390,
      hasTouch: width === 390,
    });
    p.setDefaultTimeout(8000);
    const errors = [],
      api = [];
    p.on("pageerror", () => errors.push("page error"));
    p.on("request", (r) => {
      if (r.url().includes("/api/")) {
        api.push(new URL(r.url()).pathname);
        if (/@|Test Guest|mobile|phone|email/i.test(r.postData() || ""))
          errors.push("unexpected customer data");
      }
    });
    await p.route("https://**/*", (r) => r.abort());
    const submit = p.locator('button[type="submit"]');
    const waitFor = async (text) => submit.filter({ hasText: text }).waitFor();
    const mega = p.locator("input[type=checkbox]").first();
    const dialog = p.locator("dialog[open]");
    const open = () => submit.click();
    const confirm = () =>
      dialog.getByRole("button", { name: /Create local test order/ }).evaluate((b) => {
        b.click();
        b.click();
      });
    if (width === 390) await p.route("**/api/products", (r) => r.abort(), { times: 1 });
    await p.goto(site + "/checkout");
    if (width === 390) {
      await waitFor("Retry");
      await open();
    }
    await waitFor("Review order · ₹199");
    assert(await p.locator("input[type=checkbox]").last().isDisabled());
    assert(await p.locator('[aria-label^="Increase quantity"]').first().isDisabled());
    assert(await p.locator('[aria-label^="Decrease quantity"]').first().isDisabled());
    for (const [field, value] of [
      ["name", "   "],
      ["email", "bad"],
      ["phone", "123"],
    ]) {
      const input = p.locator("#checkout-" + field),
        old = await input.inputValue();
      await input.fill(value);
      await open();
      assert.equal(await input.getAttribute("aria-invalid"), "true");
      await input.fill(old);
    }
    assert(!api.includes("/api/checkout"));
    await mega.check();
    await waitFor("₹496");
    await p.locator('aside [aria-label^="Decrease quantity"]').last().click();
    await waitFor("₹199");
    assert(!(await mega.isChecked()));
    await p.locator("summary").click();
    await p.getByLabel("Coupon code").fill("NOT_A_COUPON");
    await p.getByText("Apply", { exact: true }).click();
    await p.getByText("Coupon invalid or unavailable.").waitFor();
    if (width === 1366) {
      await p.route(
        "**/api/checkout/quote",
        async (r) => {
          const response = await r.fetch();
          await new Promise((resolve) => setTimeout(resolve, 600));
          await r.fulfill({ response });
        },
        { times: 1 },
      );
      await mega.check();
      await mega.uncheck();
      await waitFor("₹199");
      await p.waitForTimeout(700);
      await waitFor("₹199");
      await mega.check();
      await waitFor("₹496");
    }
    const total = width === 390 ? "₹199" : "₹496";
    await p.reload();
    await waitFor(total);
    assert.equal(await mega.isChecked(), width === 1366);
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    if (width === 1366)
      await p.route(
        "**/api/create-order",
        async (r) => {
          await r.fetch();
          await r.abort();
        },
        { times: 1 },
      );
    await open();
    await confirm();
    if (width === 1366) {
      await dialog.getByRole("button", { name: /Retry/ }).click();
      await waitFor("Review order");
      await open();
      await confirm();
    }
    await dialog.getByText(/Awaiting payment/).waitFor();
    const number = (await dialog.innerText()).match(/PTK-[a-f0-9]{8}-[a-f0-9]{4}/i)?.[0];
    assert(number);
    assert((await dialog.innerText()).includes(total));
    assert.equal(api.filter((path) => path === "/api/checkout").length, 1);
    assert.equal(api.filter((path) => path === "/api/create-order").length, width === 390 ? 1 : 2);
    await p.reload();
    await waitFor("Payment pending");
    assert((await p.locator("body").innerText()).includes(number));
    const denied = await p.evaluate(async () => {
      const { orderId } = JSON.parse(sessionStorage.getItem("ptk.local-order.v1"));
      return (
        await fetch("/api/request-download", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId, fileId: "fixture" }),
        })
      ).status;
    });
    assert.equal(denied, 404);
    assert(
      await p.evaluate(
        () =>
          !/@|Test Guest|ptk_session/.test(JSON.stringify(sessionStorage)) &&
          !document.cookie.includes("ptk_session"),
      ),
    );
    if (width === 390)
      await p.evaluate(() => {
        const key = "ptk.local-order.v1";
        sessionStorage.setItem(
          key,
          JSON.stringify({ ...JSON.parse(sessionStorage.getItem(key)), expires: 1 }),
        );
      });
    else await p.context().clearCookies();
    await p.reload();
    await waitFor("Restart checkout");
    await open();
    await waitFor("Review order");
    assert.deepEqual(errors, []);
    console.log(width, number, total, "pending, refresh, ownership and download denial OK");
    await p.close();
  }
} finally {
  await browser.close();
}
