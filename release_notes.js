'use strict'

// Builds a short release summary from a version string and list of changes.
function formatReleaseNotes(version, changes) {
  const cleanVersion = String(version || '').trim()
  if (!cleanVersion) {
    throw new Error('Version is required')
  }
  const items = Array.isArray(changes)
    ? changes.map((item) => String(item).trim()).filter(Boolean)
    : []

  const lines = [`## Release ${cleanVersion}`]
  if (items.length === 0) {
    lines.push('- No notable changes')
  } else {
    for (const item of items) {
      lines.push(`- ${item}`)
    }
  }
  return lines.join('\n')
}

module.exports = { formatReleaseNotes }
