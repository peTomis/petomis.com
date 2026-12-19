import { expect, test, type Page } from "@playwright/test"

async function openDetails(page: Page) {
  await page.goto("/")
  const trigger = page.getByRole("button", { name: /Show details about/ }).first()
  await trigger.focus()
  await trigger.press("Enter")
  const dialog = page.getByRole("dialog")
  await expect(dialog).toBeVisible()
  await expect(dialog).toHaveAccessibleName(/\S/)
  return { trigger, dialog }
}

test("contains keyboard focus, blocks background focus and restores it on Escape", async ({ page }) => {
  const { trigger, dialog } = await openDetails(page)
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden")
  // Native modality blocks programmatic focus outside the dialog too.
  await page.locator("#contact-email").evaluate((element: HTMLInputElement) => element.focus())
  expect(await dialog.evaluate(element => element.contains(document.activeElement))).toBe(true)

  const close = dialog.getByRole("button", { name: "Close", exact: true })
  const lastLink = dialog.getByRole("link").last()
  await close.focus()
  await page.keyboard.press("Shift+Tab")
  await expect(lastLink).toBeFocused()
  await page.keyboard.press("Tab")
  await expect(close).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(dialog).toHaveCount(0)
  await expect(trigger).toBeFocused()
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden")
})

test("content clicks stay open; close button and backdrop dismiss", async ({ page }) => {
  const { trigger, dialog } = await openDetails(page)
  await dialog.getByRole("heading", { level: 2 }).click()
  await expect(dialog).toBeVisible()
  // The red light: on wide screens the only part of Close that takes a click.
  await dialog.getByRole("button", { name: "Close", exact: true }).locator("span").first().click()
  await expect(dialog).toHaveCount(0)
  await expect(trigger).toBeFocused()
  await trigger.press("Enter")
  await expect(dialog).toBeVisible()
  await page.mouse.click(1, 1)
  await expect(dialog).toHaveCount(0)
  await expect(trigger).toBeFocused()
})

test("unmount restores the original inline scroll style", async ({ page }) => {
  await page.goto("/")
  await page.locator("body").evaluate(element => { element.style.overflow = "auto" })
  const trigger = page.getByRole("button", { name: /Show details about/ }).first()
  await trigger.click()
  await expect(page.getByRole("dialog")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(page.locator("body")).toHaveCSS("overflow", "auto")
})

test("open project details follow locale changes without losing selection", async ({ page }) => {
  await page.goto("/")
  await page.getByRole("button", { name: "Show details about Pienissimo", exact: true }).click()
  const dialog = page.getByRole("dialog", { name: "Pienissimo", exact: true })
  await expect(dialog.getByRole("heading", { name: "Multi-tenant booking engine", exact: true })).toBeVisible()

  // The language picker is correctly inert while a modal is open. Simulate
  // a client-side locale navigation using the existing Next.js router instead.
  await page.evaluate(async () => {
    const { next } = window as unknown as {
      next: { router: { replace: (
        _url: string, _as: string, _options: { locale: string; scroll: boolean }
      ) => Promise<boolean> } }
    }
    await next.router.replace("/", "/", { locale: "it-IT", scroll: false })
  })

  await expect(page).toHaveURL(/\/it-IT$/)
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole("heading", { name: "Motore di prenotazione multi-tenant", exact: true })).toBeVisible()
  await expect(dialog.getByRole("heading", { name: "Multi-tenant booking engine", exact: true })).toHaveCount(0)
  await page.keyboard.press("Escape")
  await expect(dialog).toHaveCount(0)
  // Closing clears the ID, so a subsequent selection opens a different project.
  await page.getByRole("button", { name: /Anubi Digital/ }).click()
  await expect(page.getByRole("dialog", { name: "Anubi Digital", exact: true })).toBeVisible()
})

test("with reduced motion the heading's letters dissolve in place", async ({ page }) => {
  const { dialog } = await openDetails(page)
  const letters = dialog.locator("[data-letter]")
  const body = dialog.locator(".window-body")
  await expect(letters.first()).toBeVisible()
  await body.evaluate(element => { element.scrollTop = 60 })
  await expect.poll(() => letters.evaluateAll(all => all.some(letter => letter.style.opacity !== ""))).toBe(true)
  expect(await letters.evaluateAll(all => all.some(letter => letter.style.transform !== ""))).toBe(false)
  // No copies of the letters either: nothing flies.
  await expect(dialog.locator(".vortex-echo").first()).toBeAttached()
  expect(await dialog.locator(".vortex-echo").evaluateAll(all => all.some(echo => echo.checkVisibility({ visibilityProperty: true })))).toBe(false)
  await body.evaluate(element => { element.scrollTop = 600 })
  await expect(letters.first()).toBeHidden()
  await expect(letters.last()).toBeHidden()
})

test.describe("heading vortex", () => {
  test.use({ reducedMotion: "no-preference" })

  test("scrolling feeds the heading to the sphere; scrolling back returns it", async ({ page }) => {
    const { dialog } = await openDetails(page)
    const letters = dialog.locator("[data-letter]")
    const echoes = dialog.locator(".vortex-echo")
    const body = dialog.locator(".window-body")
    const anyEchoShows = () => echoes.evaluateAll(all => all.some(echo => echo.checkVisibility({ visibilityProperty: true })))
    await expect(letters.first()).toBeVisible()
    expect(await anyEchoShows()).toBe(false)
    // In the vortex the letters leave copies of themselves.
    await body.evaluate(element => { element.scrollTop = 90 })
    await expect.poll(anyEchoShows).toBe(true)
    await body.evaluate(element => { element.scrollTop = 600 })
    await expect(letters.first()).toBeHidden()
    await expect(letters.last()).toBeHidden()
    await expect.poll(anyEchoShows).toBe(false)
    // The real heading still names the dialog and takes the letters' place.
    await expect(dialog).toHaveAccessibleName(/\S/)
    await body.evaluate(element => { element.scrollTop = 0 })
    await expect(letters.first()).toBeVisible()
    await expect.poll(() => letters.evaluateAll(all => all.every(letter => letter.style.cssText === ""))).toBe(true)
    expect(await anyEchoShows()).toBe(false)
  })
})
