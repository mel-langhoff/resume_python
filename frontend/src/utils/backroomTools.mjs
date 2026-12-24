// Pure local tools. No network, API keys, or tracking.

// @snippet words
export function analyzeText(text) {
  const words = String(text).toLowerCase().match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) || []
  const frequency = new Map()
  for (const word of words) frequency.set(word, (frequency.get(word) || 0) + 1)
  const ranked = [...frequency].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  const sentences = String(text).trim().split(/[.!?]+(?:\s|$)/u).filter(s => s.trim()).length
  return {
    words: words.length, unique: frequency.size,
    characters: [...String(text)].length, sentences,
    diversity: words.length ? frequency.size / words.length : 0,
    ranked: ranked.slice(0, 10),
  }
}
// @end

// @snippet json
export function transformJSON(text, compact = false) {
  return JSON.stringify(JSON.parse(text), null, compact ? undefined : 2)
}
// @end

// @snippet stencil
export function processPixels(source, width, height, mode = 'threshold', threshold = 128) {
  if (source.length !== width * height * 4) throw new Error('Invalid pixel buffer')
  const output = new Uint8ClampedArray(source.length)
  const gray = new Float32Array(width * height)
  for (let i = 0; i < gray.length; i++) {
    const p = i * 4
    // Composite transparent pixels against white before converting luminance.
    const a = source[p + 3] / 255
    gray[i] = a * (0.2126 * source[p] + 0.7152 * source[p + 1] + 0.0722 * source[p + 2]) + (1 - a) * 255
  }
  const at = (x, y) => gray[Math.max(0, Math.min(height - 1, y)) * width + Math.max(0, Math.min(width - 1, x))]
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const i = y * width + x
    let value = gray[i]
    if (mode === 'threshold') value = value >= threshold ? 255 : 0
    else if (mode === 'invert') value = 255 - value
    else if (mode === 'edges') {
      const gx = -at(x-1,y-1) + at(x+1,y-1) - 2*at(x-1,y) + 2*at(x+1,y) - at(x-1,y+1) + at(x+1,y+1)
      const gy = -at(x-1,y-1) - 2*at(x,y-1) - at(x+1,y-1) + at(x-1,y+1) + 2*at(x,y+1) + at(x+1,y+1)
      value = Math.hypot(gx, gy) >= threshold * 3 ? 0 : 255
    }
    output[i * 4] = output[i * 4 + 1] = output[i * 4 + 2] = value; output[i * 4 + 3] = 255
  }
  return output
}
// @end

// @snippet palette
export function extractPalette(pixels, count = 6) {
  const bins = new Map()
  for (let i = 0; i < pixels.length; i += 4) {
    const [r,g,b,a] = pixels.subarray(i, i + 4)
    if (a < 128) continue
    const key = ((r >> 5) << 6) | ((g >> 5) << 3) | (b >> 5)
    const bucket = bins.get(key) || { r: 0, g: 0, b: 0, n: 0 }
    bucket.r += r; bucket.g += g; bucket.b += b; bucket.n++
    bins.set(key, bucket)
  }
  const sorted = [...bins.values()].sort((a,b) => b.n - a.n)
    .map(v => [v.r, v.g, v.b].map(c => Math.round(c / v.n)))
  const chosen = []
  for (const color of sorted) {
    if (chosen.every(c => Math.hypot(...c.map((v,i) => v - color[i])) >= 45)) chosen.push(color)
    if (chosen.length >= count) break
  }
  return chosen.map(rgb => '#' + rgb.map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase())
}
// @end

// @snippet sorting
export function sortFrames(values, algorithm = 'bubble') {
  const a = [...values]
  const frames = [{ values: [...a], active: [], comparisons: 0, moves: 0 }]
  let comparisons = 0, moves = 0
  const snapshot = active => frames.push({ values: [...a], active, comparisons, moves })
  if (algorithm === 'insertion') {
    for (let i = 1; i < a.length; i++) {
      let j = i
      while (j > 0) {
        comparisons++; snapshot([j-1,j])
        if (a[j-1] <= a[j]) break
        ;[a[j-1], a[j]] = [a[j], a[j-1]]
        moves++; snapshot([j-1,j]); j--
      }
    }
  } else {
    for (let end = a.length - 1; end > 0; end--) {
      let swapped = false
      for (let i = 0; i < end; i++) {
        comparisons++; snapshot([i,i+1])
        if (a[i] > a[i+1]) {
          ;[a[i],a[i+1]] = [a[i+1],a[i]]
          moves++; swapped = true; snapshot([i,i+1])
        }
      }
      if (!swapped) break
    }
  }
  snapshot([])
  return frames
}
// @end

// @snippet prompt
export function makeBashPrompt(theme = 'barbie', showBranch = true, showVenv = true) {
  const themes = {
    barbie: ['1;35', '1;31', '🎀'],
    deco: ['1;33', '0;32', '✦'],
    terminal: ['1;32', '0;36', '◆'],
  }
  const [accent, branch, mark] = themes[theme] || themes.barbie
  const color = code => '\\[\\e[' + code + 'm\\]'
  const reset = color('0')
  // Use literal command substitutions in PS1, rather than evaluating
  // user-controlled branch names as shell source.
  const lines = []
  if (showBranch) lines.push(
    'mel_branch() {',
    '  local branch',
    '  branch=$(git symbolic-ref --short HEAD 2>/dev/null) || return 0',
    '  printf " [%s]" "$branch"',
    '}',
  )
  if (showVenv) lines.push(
    'mel_venv() {',
    '  [[ -n "$VIRTUAL_ENV" ]] && printf "(%s) " "${VIRTUAL_ENV##*/}"',
    '  return 0',
    '}',
  )
  const prompt = color(accent) + (showVenv ? '$(mel_venv)' : '') +
    '\\w' + reset + color(branch) + (showBranch ? '$(mel_branch)' : '') +
    reset + '\\n' + mark + ' '
  lines.push("PS1='" + prompt + "'")
  return lines.join('\n') + '\n'
}
// @end
