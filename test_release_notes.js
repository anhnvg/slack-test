'use strict'

const assert = require('node:assert/strict')
const { formatReleaseNotes } = require('./release_notes')

assert.equal(
  formatReleaseNotes('1.2.0', ['Add release notes helper', 'Include unit checks']),
  [
    '## Release 1.2.0',
    '- Add release notes helper',
    '- Include unit checks',
  ].join('\n'),
)

assert.equal(
  formatReleaseNotes('1.2.0', []),
  '## Release 1.2.0\n- No notable changes',
)

assert.equal(
  formatReleaseNotes(' 1.2.1 ', ['  Trim whitespace  ', '']),
  '## Release 1.2.1\n- Trim whitespace',
)

assert.throws(() => formatReleaseNotes('', ['x']), /Version is required/)

console.log('Release notes checks passed')
