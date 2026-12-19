const assert = require('node:assert/strict')
const { test } = require('node:test')
const fs = require('node:fs')

// Reads the headers of one `- pattern:` block of customHttp.yml. The file
// only uses `- key:` / `value:` pairs with quoted scalars, so no YAML parser
// is needed; anything else fails the test loudly rather than being skipped.
function amplifyHeaders(pattern) {
  const lines = fs.readFileSync('customHttp.yml', 'utf8').split('\n')
  const start = lines.findIndex((line) => line.trim() === `- pattern: '${pattern}'`)
  assert.notEqual(start, -1, `customHttp.yml has no pattern '${pattern}'`)

  const unquote = (raw) => {
    const text = raw.trim()
    if (text.startsWith("'") && text.endsWith("'")) return text.slice(1, -1).replaceAll("''", "'")
    if (text.startsWith('"') && text.endsWith('"')) return JSON.parse(text)
    throw new Error(`Unquoted YAML value in customHttp.yml: ${text}`)
  }

  const headers = new Map()
  let key = null
  for (const line of lines.slice(start + 1)) {
    const trimmed = line.trim()
    if (trimmed.startsWith('- pattern:')) break
    if (trimmed.startsWith('- key:')) key = unquote(trimmed.slice('- key:'.length))
    else if (trimmed.startsWith('value:')) {
      assert.ok(key, `value without a key in customHttp.yml: ${trimmed}`)
      headers.set(key, unquote(trimmed.slice('value:'.length)))
      key = null
    }
  }
  return headers
}

test('Amplify serves exactly the production security headers', async () => {
  const { securityHeaders } = await import('../security-headers.mjs')
  const expected = new Map(
    securityHeaders({ production: true }).map(({ key, value }) => [key, value])
  )
  assert.deepEqual(amplifyHeaders('**'), expected)
})

test('development drops HSTS and HTTPS upgrades, and allows tooling', async () => {
  const { securityHeaders, contentSecurityPolicy } = await import('../security-headers.mjs')
  const keys = securityHeaders({ production: false }).map(({ key }) => key)
  assert.ok(!keys.includes('Strict-Transport-Security'))

  const csp = contentSecurityPolicy({ production: false })
  assert.ok(!csp.includes('upgrade-insecure-requests'))
  assert.match(csp, /script-src 'self' 'unsafe-eval'/)
})

test('production CSP allows no inline or eval scripts and no third-party fonts', async () => {
  const { contentSecurityPolicy } = await import('../security-headers.mjs')
  const csp = contentSecurityPolicy({ production: true })
  assert.match(csp, /script-src 'self';/)
  assert.doesNotMatch(csp, /unsafe-eval|googleapis|gstatic/)
})
