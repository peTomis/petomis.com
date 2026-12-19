const assert = require('node:assert/strict')
const { test } = require('node:test')
const fs = require('node:fs')

// The email signature links to these files by their public URL
// (https://www.petomis.com/images/<name>). No code imports them, so nothing
// else would notice a rename or a deletion: this test does.
const SIGNATURE_IMAGES = [
  'profile_picture.png',
  'link.png',
  'map.png',
  'phone.png',
  'mail.png',
  'logo.png',
  'pienissimo_logo_blu.png',
]

test('every image the email signature links to is still in public/images', () => {
  const missing = SIGNATURE_IMAGES.filter((name) => !fs.existsSync(`public/images/${name}`))
  assert.deepEqual(missing, [])
})
