import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BashTool, JsonTool, PaletteTool, PixelTool, RegexTool, SortingTool, WordsTool, SourceCode } from '../components/BackroomTools'
import workshop from '../assets/backroom/workshop.webp'
import '../styles/Backroom.css'

const schnibbles = [
  { id: 'stencil', title: 'Pixel Peeler', category: 'Computer vision', symbol: '◩', description: 'Take an image apart, one pixel at a time. Test luminance, thresholds, inversion and edge detection.', Tool: PixelTool },
  { id: 'words', title: 'Linguistic Dissection', category: 'Text analysis', symbol: 'Aa', description: 'A little computational linguistics: word frequencies, vocabulary diversity and descriptive text statistics.', Tool: WordsTool },
  { id: 'regex', title: 'Regex Wrecks', category: 'Pattern matching', symbol: '.*', description: 'Experiment with regular expressions without accidentally holding the browser hostage.', Tool: RegexTool },
  { id: 'json', title: 'JSON Janitor', category: 'Data wrangling', symbol: '{ }', description: 'Validate, format and compact JSON. Clean up your mess before the parser throws a tantrum.', Tool: JsonTool },
  { id: 'palette', title: 'Color Me Impressed', category: 'Image processing', symbol: '◉', description: 'Find a handful of representative colors in a photograph using RGB quantization.', Tool: PaletteTool },
  { id: 'sorting', title: 'The Algorithm Aquarium', category: 'Algorithms', symbol: '▥', description: 'Watch bubble and insertion sort rearrange data, then compare the number of comparisons and swaps.', Tool: SortingTool },
  { id: 'prompt', title: 'Git Blame Barbie', category: 'Shell customization', symbol: '>_', description: 'Make Git Bash substantially less boring. Assemble a colorful shell prompt with Git and virtual environment indicators.', Tool: BashTool },
]

export default function Backroom() {
  const location = useLocation()
  const [active,setActive] = useState(schnibbles[0].id)
  const [entering,setEntering] = useState(() => Boolean(location.state?.backroomEntrance) &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const page = useRef(null)
  const heading = useRef(null)
  const workbench = useRef(null)
  const panel = useRef(null)
  const selected = schnibbles.find(item => item.id === active)
  const Tool = selected.Tool

  useEffect(() => {
    page.current?.scrollTo(0,0)
    heading.current?.focus({ preventScroll: true })
  },[])
  useEffect(() => {
    if (!entering) return
    const timeout = setTimeout(() => setEntering(false), 920)
    return () => clearTimeout(timeout)
  },[entering])

  function choose(id) {
    setActive(id)
    if (window.matchMedia('(max-width: 850px)').matches) {
      requestAnimationFrame(() => panel.current?.scrollIntoView({
        block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      }))
    }
  }

  return (
    <main className="br-page" ref={page}>
      <header className="br-nav">
        <Link to="/" className="br-back">← Machine</Link>
        <span className="br-nav-name">Mel Langhoff</span>
        <nav aria-label="Portfolio navigation"><Link to="/projects">Projects</Link><Link to="/art">Art</Link><Link to="/contact">Contact</Link></nav>
      </header>

      <section className="br-hero" aria-labelledby="br-title">
        <img className="br-hero-art" src={workshop} alt="A vintage soda machine, analog electronic equipment, a glowing green terminal and a velvet theater curtain in the workshop." fetchPriority="high"/>
        <div className="br-hero-copy">
          <p className="br-kicker">Research &amp; development <span>◆</span> Free play</p>
          <h1 id="br-title" ref={heading} tabIndex={-1}><span>The</span> Backroom<span className="br-period">.</span></h1>
          <p className="br-hero-line">Code Schnibbles.</p>
          <p>Little bits of code, experiments and unnecessary inventions. Pick something off the workbench and see what it does.</p>
        </div>
      </section>

      <section className="br-lab" id="workbench" ref={workbench} aria-label="Code experiments">
        <div className="br-lab-heading">
          <div><p className="br-kicker">Schnibbles &amp; shit</p><h2>On the workbench.</h2></div>
          <p>Choose a live experiment. Every tool runs in your browser.</p>
        </div>
        <div className="br-workbench-layout">
          <aside className="br-rack" aria-label="Choose an experiment">
            <div className="br-rack-title"><span className="br-pilot" aria-hidden="true"/><span>Instrument selector</span></div>
            {schnibbles.map(item => (
              <button className={'br-instrument' + (active === item.id ? ' br-instrument-active' : '')} key={item.id} type="button" aria-pressed={active === item.id} aria-controls="br-live-panel" onClick={() => choose(item.id)}>
                <span className="br-instrument-icon" aria-hidden="true">{item.symbol}</span>
                <span className="br-instrument-name"><strong>{item.title}</strong><small>{item.category}</small></span>
                <span className="br-instrument-lamp" aria-hidden="true"/>
              </button>
            ))}
          </aside>
          <article className="br-instrument-panel" id="br-live-panel" ref={panel} aria-labelledby="br-tool-title">
            <header className="br-panel-header">
              <div><p className="br-kicker">{selected.category}</p><h3 id="br-tool-title">{selected.title}</h3></div>
              <span className="br-power"><i aria-hidden="true"/> Online</span>
            </header>
            <div className="br-panel-body">
              <p className="br-tool-description">{selected.description}</p>
              <div className="br-tool" key={selected.id}><Tool/></div>
              <SourceCode key={selected.id+'-source'} id={selected.id}/>
            </div>
          </article>
        </div>
      </section>
      <footer className="br-footer"><span>Not everything deserves its own repository.</span><Link to="/">← Return to the machine</Link></footer>
      {entering && <div className="br-reveal" aria-hidden="true"><div/><div/></div>}
    </main>
  )
}
