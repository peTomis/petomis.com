const assert = require('node:assert/strict')
const { test } = require('node:test')
const fs = require('node:fs')

// The email signature links to these files by their public URL
// (https://www.petomis.com/images/<name>). No code imports them, so nothing
// else would notice a rename or a deletion: this test does.
const SIGNATURE_IMAGES = [
  'profile_picture.png',
  'profile_picture_2.png',
  'profile_picture_blu.png',
  'link.png',
  'link_2.png',
  'link_blu.png',
  'map.png',
  'map_2.png',
  'map_blu.png',
  'phone.png',
  'phone_2.png',
  'phone_blu.png',
  'mail.png',
  'mail_2.png',
  'mail_blu.png',
  'logo.png',
  'pienissimo_logo_blu.png',
]

test('every image the email signature links to is still in public/images', () => {
  const missing = SIGNATURE_IMAGES.filter((name) => !fs.existsSync(`public/images/${name}`))
  assert.deepEqual(missing, [])
})
