// A worker prevents a pathological regex from locking the portfolio's UI.
self.onmessage = ({ data }) => {
  try {
    const { pattern, flags, text } = data
    if (pattern.length > 300 || text.length > 20000) throw new Error('Input is too large for this playground.')
    const expression = new RegExp(pattern, flags.includes('g') ? flags : flags + 'g')
    const matches = []
    for (const match of text.matchAll(expression)) {
      matches.push({ text: match[0], index: match.index, groups: match.slice(1) })
      if (matches.length === 200) break
    }
    self.postMessage({ matches, capped: matches.length === 200 })
  } catch (error) {
    self.postMessage({ error: error.message })
  }
}
