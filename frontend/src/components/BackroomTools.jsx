import { useEffect, useMemo, useRef, useState } from 'react'
import sample from '../assets/backroom/workshop.webp'
import { analyzeText, transformJSON, processPixels, extractPalette, sortFrames, makeBashPrompt } from '../utils/backroomTools.mjs'
import source from '../utils/backroomTools.mjs?raw'
import regexSource from '../utils/backroomRegex.worker.mjs?raw'

function snippet(id) {
  if (id === 'regex') return regexSource.trim()
  return source.split('// @snippet ' + id + '\n')[1]?.split('// @end')[0].trim() || ''
}

export function Copy({ value, children = 'Copy' }) {
  const [message, setMessage] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setMessage('Copied.')
    } catch {
      setMessage('Clipboard unavailable. Select the text and copy it manually.')
    }
  }
  return <span className="br-copy-wrap"><button type="button" className="br-action br-action-small" onClick={copy}>{children}</button><span className="br-copy-feedback" role="status">{message}</span></span>
}

export function SourceCode({ id }) {
  const text = snippet(id)
  return (
    <details className="br-source">
      <summary><span aria-hidden="true">&lt;/&gt;</span> Inspect the source code <small>JavaScript</small></summary>
      <div className="br-source-body"><Copy value={text}>Copy source</Copy><pre><code>{text}</code></pre></div>
    </details>
  )
}

export function WordsTool() {
  const [text, setText] = useState("Language has always been a huge part of my life. I earned degrees in linguistics and Spanish. I decided to learn a few languages that computers speak, too.")
  const analysis = useMemo(() => analyzeText(text), [text])
  const values = [
    ['Words', analysis.words], ['Unique words', analysis.unique], ['Characters', analysis.characters],
    ['Sentences*', analysis.sentences], ['Lexical diversity', (analysis.diversity * 100).toFixed(1) + '%'],
  ]
  const report = values.map(([label,value]) => label + ': ' + value).join('\n') + '\n\n' + analysis.ranked.map(([word,count]) => word + ': ' + count).join('\n')
  return <>
    <label className="br-field">Your text<textarea value={text} onChange={event => setText(event.target.value)} rows={6} maxLength={30000} spellCheck={false}/></label>
    <div className="br-meters">{values.map(([label,value]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
    <h3>Most frequent terms</h3>
    {analysis.ranked.length ? <div className="br-frequency">{analysis.ranked.map(([word,count]) =>
      <div key={word}><span>{word}</span><span className="br-frequency-track"><i style={{ width: (count / analysis.ranked[0][1] * 100) + '%' }} /></span><strong>{count}</strong></div>
    )}</div> : <p>No words to analyze.</p>}
    <p className="br-note">*Sentence count uses punctuation heuristics; lexical diversity is unique words divided by total words. This is a small descriptive tool, not a semantic NLP model.</p>
    <Copy value={report}>Copy report</Copy>
  </>
}

export function JsonTool() {
  const [text,setText] = useState('{"project":"Understudy","offline":true,"styles":["Art Nouveau","Art Deco"],"subscriptions":0}')
  const [message,setMessage] = useState('')
  const [error,setError] = useState(false)
  function format(compact) {
    try { setText(transformJSON(text, compact)); setError(false); setMessage(compact ? 'Valid JSON · compacted' : 'Valid JSON · formatted') }
    catch (e) { setError(true); setMessage(e.message) }
  }
  return <>
    <label className="br-field">JSON input<textarea className="br-code-input" rows={10} maxLength={60000} spellCheck={false} value={text} onChange={e => { setText(e.target.value); setMessage(''); setError(false) }} /></label>
    <div className="br-actions"><button className="br-action" onClick={() => format(false)}>Format</button><button className="br-action" onClick={() => format(true)}>Minify</button><Copy value={text}/></div>
    <p className={`br-output-status ${error ? 'br-error' : ''}`} role="status">{message || 'Paste JSON and choose an operation.'}</p>
  </>
}

export function RegexTool() {
  const [pattern,setPattern] = useState('\\b[A-Z][a-z]+\\b')
  const [flags,setFlags] = useState('g')
  const [text,setText] = useState('Milwaukee, Wisconsin. Jamestown, Colorado. Mel built Understudy.')
  const [result,setResult] = useState(null)
  const [running,setRunning] = useState(false)
  const worker = useRef(null)
  const timeout = useRef(null)
  function stop() {
    worker.current?.terminate(); worker.current = null
    clearTimeout(timeout.current)
  }
  useEffect(() => () => { worker.current?.terminate(); clearTimeout(timeout.current) }, [])
  function execute() {
    stop(); setResult(null); setRunning(true)
    try {
      const instance = new Worker(new URL('../utils/backroomRegex.worker.mjs', import.meta.url), { type: 'module' })
      worker.current = instance
      const finish = data => {
        if (worker.current !== instance) return
        stop(); setRunning(false); setResult(data)
      }
      instance.onmessage = e => finish(e.data)
      instance.onerror = () => finish({ error: 'The regex worker could not run.' })
      timeout.current = setTimeout(() => finish({ error: 'Timed out after 1.5 seconds. Try a simpler expression.' }), 1500)
      instance.postMessage({ pattern, flags, text })
    } catch (e) { stop(); setRunning(false); setResult({ error: e.message }) }
  }
  return <>
    <div className="br-field-row">
      <label className="br-field">Regular expression<input className="br-code-input" value={pattern} maxLength={300} spellCheck={false} onChange={e => setPattern(e.target.value)}/></label>
      <label className="br-field br-flags">Flags<input className="br-code-input" value={flags} maxLength={8} spellCheck={false} onChange={e => setFlags(e.target.value)}/></label>
    </div>
    <label className="br-field">Test string<textarea rows={5} value={text} maxLength={20000} onChange={e => setText(e.target.value)}/></label>
    <div className="br-actions"><button className="br-action" onClick={execute} disabled={running}>{running ? 'Running…' : 'Run expression'}</button>{running && <button className="br-action" onClick={() => { stop(); setRunning(false); setResult({ error: 'Stopped.' }) }}>Stop</button>}</div>
    {result?.error && <p role="alert" className="br-error br-output-status">{result.error}</p>}
    {result?.matches && <>
      <p role="status">{result.matches.length}{result.capped ? '+' : ''} matches</p>
      <div className="br-regex-results">{result.matches.map((m,i) => <div key={i}><code>{m.text || '(empty match)'}</code><span>index {m.index}{m.groups.length ? ' · groups: ' + m.groups.map(g => g ?? '(unmatched)').join(', ') : ''}</span></div>)}</div>
    </>}
    <p className="br-note">Runs in a disposable Web Worker with a timeout and a 200-match cap. Global matching is enabled automatically.</p>
  </>
}

function useImage(limit = 1000) {
  const [url,setURL] = useState(sample)
  const [pixels,setPixels] = useState(null)
  const [error,setError] = useState('')
  const [loading,setLoading] = useState(true)
  const uploaded = useRef(null)
  useEffect(() => {
    let alive = true
    const image = new Image()
    image.onload = () => {
      if (!alive) return
      try {
        if (image.naturalWidth * image.naturalHeight > 40000000) throw new Error('This image is too large. Please resize it first.')
        const scale = Math.min(1, limit / Math.max(image.naturalWidth, image.naturalHeight))
        const canvas = document.createElement('canvas')
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))
        const ctx = canvas.getContext('2d', { willReadFrequently: true })
        ctx.drawImage(image,0,0,canvas.width,canvas.height)
        setPixels(ctx.getImageData(0,0,canvas.width,canvas.height)); setError('')
      } catch (e) { setPixels(null); setError(e.message) }
      setLoading(false)
    }
    image.onerror = () => { if (alive) { setPixels(null); setError('Unable to decode this image. Try PNG, JPEG or WebP.'); setLoading(false) } }
    image.src = url
    return () => { alive = false; image.onload = null; image.onerror = null }
  }, [url,limit])
  useEffect(() => () => { if (uploaded.current) URL.revokeObjectURL(uploaded.current) }, [])
  function loadFile(file) {
    if (!file) return
    if (!/^image\/(png|jpeg|webp|gif|bmp|avif|x-icon|vnd\.microsoft\.icon)$/.test(file.type) || file.size > 15*1024*1024) {
      setError('Choose a raster image under 15 MB (PNG, JPEG or WebP recommended).'); return
    }
    const next = URL.createObjectURL(file)
    if (uploaded.current) URL.revokeObjectURL(uploaded.current)
    uploaded.current = next
    setPixels(null); setLoading(true); setError(''); setURL(next)
  }
  function reset() {
    if (url === sample) return
    if (uploaded.current) URL.revokeObjectURL(uploaded.current)
    uploaded.current = null
    setPixels(null); setLoading(true); setError(''); setURL(sample)
  }
  return { url,pixels,error,loading,loadFile,reset }
}

function ImageControls({ image }) {
  return <><div className="br-actions br-image-actions">
    <label className="br-action br-file">Upload image<input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/avif,image/bmp" onChange={e => { image.loadFile(e.target.files?.[0]); e.currentTarget.value = '' }} /></label>
    <button className="br-action" onClick={image.reset}>Use workshop sample</button>
    <span className="br-note">Local processing · no upload to a server</span>
  </div>{image.error && <p className="br-error" role="alert">{image.error}</p>}{image.loading && <p role="status">Reading image…</p>}</>
}
export function PixelTool() {
  const image = useImage(1000)
  const [mode,setMode] = useState('edges')
  const [threshold,setThreshold] = useState(76)
  const canvas = useRef(null)
  useEffect(() => {
    if (!image.pixels || !canvas.current) return
    const { data,width,height } = image.pixels
    const output = processPixels(data,width,height,mode,threshold)
    canvas.current.width = width; canvas.current.height = height
    const ctx = canvas.current.getContext('2d')
    ctx.putImageData(new ImageData(output,width,height),0,0)
  },[image.pixels,mode,threshold])
  function download() {
    canvas.current?.toBlob(blob => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a'); link.href=url; link.download='pixel-peeler.png'; link.click()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    },'image/png')
  }
  return <>
    <ImageControls image={image}/>
    <div className="br-field-row">
      <label className="br-field">Processing mode<select value={mode} onChange={e => setMode(e.target.value)}><option value="edges">Sobel edges</option><option value="threshold">Black & white threshold</option><option value="gray">Grayscale</option><option value="invert">Inverted grayscale</option></select></label>
      <label className="br-field">Threshold · {threshold}<input type="range" min="1" max="254" value={threshold} disabled={mode === 'gray' || mode === 'invert'} onChange={e => setThreshold(Number(e.target.value))}/></label>
    </div>
    <div className="br-image-comparison">
      <figure><figcaption>Input</figcaption>{image.pixels && <img src={image.url} alt="Source for image processing"/>}</figure>
      <figure><figcaption>Processed output</figcaption><canvas ref={canvas} hidden={!image.pixels} aria-label="Processed image"/></figure>
    </div>
    <button className="br-action" disabled={!image.pixels} onClick={download}>Download PNG</button>
    <p className="br-note">A classical computer vision experiment inspired by Understudy, not the desktop app or its AI models. Images are resized to at most 1,000 pixels per side.</p>
  </>
}

export function PaletteTool() {
  const image = useImage(300)
  const palette = useMemo(() => image.pixels ? extractPalette(image.pixels.data) : [],[image.pixels])
  return <>
    <ImageControls image={image}/>
    {image.pixels && <img className="br-palette-image" src={image.url} alt="Color palette source"/>}
    {palette.length > 0 ? <><div className="br-palette">{palette.map(hex => <div key={hex}><div style={{ background: hex }}/><code>{hex}</code></div>)}</div><Copy value={palette.join(', ')}>Copy palette</Copy></> : image.pixels && <p>No opaque colors found.</p>}
    <p className="br-note">Quantizes RGB values into buckets, ranks by frequency, then removes near-duplicate colors. Up to six colors, depending on the image.</p>
  </>
}

const startingBars = [42,79,18,65,95,31,55,84,22,69,48,11]
export function SortingTool() {
  const [values,setValues] = useState(startingBars)
  const [algorithm,setAlgorithm] = useState('bubble')
  const [speed,setSpeed] = useState(120)
  const [index,setIndex] = useState(0)
  const [playing,setPlaying] = useState(false)
  const frames = useMemo(() => sortFrames(values,algorithm),[values,algorithm])
  const frame = frames[Math.min(index,frames.length-1)]
  const done = index >= frames.length-1
  useEffect(() => {
    if (!playing || done) return
    const timer = setInterval(() => setIndex(i => Math.min(i+1,frames.length-1)),speed)
    return () => clearInterval(timer)
  },[playing,done,speed,frames.length])
  useEffect(() => { if (done) setPlaying(false) },[done])
  function reset() { setPlaying(false); setIndex(0) }
  function shuffle() {
    reset()
    const next = [...startingBars]
    for (let i=next.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [next[i],next[j]]=[next[j],next[i]] }
    setValues(next)
  }
  return <>
    <div className="br-field-row">
      <label className="br-field">Algorithm<select value={algorithm} onChange={e => { reset(); setAlgorithm(e.target.value) }}><option value="bubble">Bubble sort</option><option value="insertion">Insertion sort</option></select></label>
      <label className="br-field">Playback delay · {speed} ms<input type="range" min="30" max="400" step="10" value={speed} onChange={e => setSpeed(Number(e.target.value))}/></label>
    </div>
    <div className="br-bars" role="img" aria-label={'Sorting values: ' + frame.values.join(', ')}>{frame.values.map((value,i) => <div className={frame.active.includes(i) ? 'br-bar-active' : done ? 'br-bar-done' : ''} key={i} style={{height: value+'%'}}><span>{value}</span></div>)}</div>
    <div className="br-meters"><div><strong>{frame.comparisons}</strong><span>Comparisons</span></div><div><strong>{frame.moves}</strong><span>Swaps</span></div><div><strong>{index+1}/{frames.length}</strong><span>Frame</span></div></div>
    <div className="br-actions"><button className="br-action" onClick={() => { if (done) setIndex(0); setPlaying(p => !p) }}>{playing ? 'Pause' : done ? 'Replay' : 'Play'}</button><button className="br-action" disabled={done} onClick={() => { setPlaying(false); setIndex(i => i+1) }}>Step</button><button className="br-action" onClick={reset}>Reset</button><button className="br-action" onClick={shuffle}>Shuffle</button></div>
  </>
}

export function BashTool() {
  const [theme,setTheme] = useState('barbie')
  const [branch,setBranch] = useState(true)
  const [venv,setVenv] = useState(true)
  const code = useMemo(() => makeBashPrompt(theme,branch,venv),[theme,branch,venv])
  return <>
    <label className="br-field">Prompt theme<select value={theme} onChange={e => setTheme(e.target.value)}><option value="barbie">Trap Barbie</option><option value="deco">Art Deco</option><option value="terminal">Phosphor terminal</option></select></label>
    <div className="br-actions"><label className="br-check"><input type="checkbox" checked={branch} onChange={e => setBranch(e.target.checked)}/> Git branch</label><label className="br-check"><input type="checkbox" checked={venv} onChange={e => setVenv(e.target.checked)}/> Virtual environment</label></div>
    <div className={'br-terminal br-terminal-'+theme}><div><span>{venv ? '(.venv) ' : ''}~/coding_projects/resume_python</span>{branch && <em> [schnibbles]</em>}</div><div>{theme === 'barbie' ? '🎀' : theme === 'deco' ? '✦' : '◆'} <span className="br-terminal-cursor">_</span></div></div>
    <pre className="br-generated-code"><code>{code}</code></pre>
    <Copy value={code}>Copy Bash prompt</Copy>
    <p className="br-note">Try it in Git Bash. To keep it permanently, back up your existing ~/.bashrc and add the generated snippet at the end. It changes your prompt, not your commands.</p>
  </>
}
