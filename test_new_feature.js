'use strict'

// Small feature used to try the release-please flow through a pull request.
// Run the checks with: node test_new_feature.js

const assert = require('node:assert/strict')

const VERSION_PATTERN = /^(\d+)\.(\d+)\.(\d+)$/

// Parses "major.minor.patch" into numbers. Throws on anything else.
function parseVersion(version) {
  const match = VERSION_PATTERN.exec(String(version).trim())
  if (!match) {
    throw new Error(`Invalid version: "${version}"`)
  }
  const [major, minor, patch] = match.slice(1).map(Number)
  return { major, minor, patch }
}

// Returns -1, 0, or 1 when a is lower than, equal to, or higher than b.
function compareVersions(a, b) {
  const left = parseVersion(a)
  const right = parseVersion(b)
  for (const part of ['major', 'minor', 'patch']) {
    if (left[part] !== right[part]) {
      return left[part] < right[part] ? -1 : 1
    }
  }
  return 0
}

// Returns the next version for a release type: "major", "minor", or "patch".
function bumpVersion(version, type) {
  const { major, minor, patch } = parseVersion(version)
  switch (type) {
    case 'major':
      return `${major + 1}.0.0`
    case 'minor':
      return `${major}.${minor + 1}.0`
    case 'patch':
      return `${major}.${minor}.${patch + 1}`
    default:
      throw new Error(`Unknown release type: "${type}"`)
  }
}

module.exports = { parseVersion, compareVersions, bumpVersion }

function runTests() {
  // parseVersion
  assert.deepEqual(parseVersion('1.2.3'), { major: 1, minor: 2, patch: 3 })
  assert.deepEqual(parseVersion(' 10.0.25 '), { major: 10, minor: 0, patch: 25 })
  for (const bad of ['1.2', '1.2.3.4', 'v1.2.3', '1.2.x', '', null, undefined]) {
    assert.throws(() => parseVersion(bad), /Invalid version/, `rejects ${bad}`)
  }

  // compareVersions
  assert.equal(compareVersions('1.0.0', '1.0.0'), 0)
  assert.equal(compareVersions('1.0.0', '1.0.1'), -1)
  assert.equal(compareVersions('1.1.0', '1.0.9'), 1)
  assert.equal(compareVersions('2.0.0', '1.99.99'), 1)
  assert.equal(compareVersions('1.9.0', '1.10.0'), -1, 'compares numbers, not strings')

  // bumpVersion
  assert.equal(bumpVersion('1.0.0', 'patch'), '1.0.1')
  assert.equal(bumpVersion('1.0.9', 'minor'), '1.1.0')
  assert.equal(bumpVersion('1.4.7', 'major'), '2.0.0')
  assert.throws(() => bumpVersion('1.0.0', 'huge'), /Unknown release type/)
  assert.throws(() => bumpVersion('nope', 'patch'), /Invalid version/)

  console.log('All checks passed')
}

if (require.main === module) {
  runTests()
}
