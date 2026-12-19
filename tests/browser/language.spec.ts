import { expect, test, type Page } from "@playwright/test"

// The language preference as useLocalStorage stores it (JSON-encoded).
const STORAGE_KEY = "lang"

async function saveLanguage(page: Page, value: string) {
  await page.addInitScript(
    ([key, stored]) => {
      // Only before the first load of the test: a reload must see what the
      // page itself saved since.
      if (!sessionStorage.getItem("seeded")) {
        localStorage.setItem(key, stored)
        sessionStorage.setItem("seeded", "1")
      }
    },
    [STORAGE_KEY, JSON.stringify(value)]
  )
}

const savedLanguage = (page: Page) =>
  page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? "null"), STORAGE_KEY)

async function expectLanguage(page: Page, code: "en-US" | "it-IT") {
  await expect(page.locator("html")).toHaveAttribute("lang", code)
  // The header always has a switch (the footer's too from md up): the
  // header's comes first.
  const name = code === "it-IT" ? /^Lingua: italiano\./ : /^Language: English\./
  await expect(page.getByRole("button", { name }).first()).toBeVisible()
}

test("an unprefixed visit restores the saved language, keeping query and hash", async ({ page }) => {
  await saveLanguage(page, "it-IT")
  await page.goto("/?from=portfolio#contact")
  await expect(page).toHaveURL(/\/it-IT\?from=portfolio#contact$/)
  await expectLanguage(page, "it-IT")
  expect(await savedLanguage(page)).toBe("it-IT")
})

test("an explicit Italian URL wins over a saved English preference", async ({ page }) => {
  await saveLanguage(page, "en-US")
  await page.goto("/it-IT")
  await expectLanguage(page, "it-IT")
  await expect(page).toHaveURL(/\/it-IT$/)
  await expect.poll(() => savedLanguage(page)).toBe("it-IT")
})

test("choosing a language switches the page and survives a reload", async ({ page }) => {
  await page.goto("/it-IT")
  await expectLanguage(page, "it-IT")

  await page.getByRole("button", { name: /^Lingua: italiano\./ }).first().click()
  await expect(page).toHaveURL(/\/$/)
  await expectLanguage(page, "en-US")
  await expect.poll(() => savedLanguage(page)).toBe("en-US")

  await page.reload()
  await expect(page).toHaveURL(/\/$/)
  await expectLanguage(page, "en-US")
})

test("an invalid saved value is replaced without navigating", async ({ page }) => {
  await saveLanguage(page, "klingon")
  await page.goto("/")
  await expectLanguage(page, "en-US")
  await expect(page).toHaveURL(/\/$/)
  await expect.poll(() => savedLanguage(page)).toBe("en-US")
})
