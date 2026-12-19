const assert = require('node:assert/strict')
const { test } = require('node:test')
const fs = require('node:fs')

// public/robots.txt and public/sitemap.xml are static files, so they repeat
// the origin that src/config/site.ts defines. These tests keep them in step.
const siteUrl = (() => {
  const match = fs
    .readFileSync('src/config/site.ts', 'utf8')
    .match(/export const siteUrl = "([^"]+)"/)
  assert.ok(match, 'src/config/site.ts must export siteUrl as a string literal')
  return match[1]
})()

test('siteUrl is an https origin without a trailing slash', () => {
  assert.equal(new URL(siteUrl).origin, siteUrl)
  assert.ok(siteUrl.startsWith('https://'))
})

test('robots.txt points to the sitemap on the site origin', () => {
  const robots = fs.readFileSync('public/robots.txt', 'utf8')
  assert.match(robots, new RegExp(`^Sitemap: ${siteUrl}/sitemap\\.xml$`, 'm'))
})

test('the sitemap lists both localized pages, linked to each other', () => {
  const sitemap = fs.readFileSync('public/sitemap.xml', 'utf8')
  const pages = { en: `${siteUrl}/`, it: `${siteUrl}/it-IT` }

  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  assert.deepEqual(locs, [pages.en, pages.it])

  const urls = sitemap.split('<url>').slice(1)
  for (const url of urls) {
    const alternates = Object.fromEntries(
      [...url.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]])
    )
    assert.deepEqual(alternates, { en: pages.en, it: pages.it, 'x-default': pages.en })
  }
})
