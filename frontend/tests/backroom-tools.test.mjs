import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import vm from 'node:vm'
import { analyzeText, transformJSON, processPixels, extractPalette, sortFrames, makeBashPrompt } from '../src/utils/backroomTools.mjs'

test('text analysis recognizes Unicode and contractions', () => {
  const r = analyzeText("Hola, español! Hola. I'm Mel.")
  assert.equal(r.words,5)
  assert.equal(r.unique,4)
  assert.equal(r.sentences,3)
  assert.deepEqual(r.ranked[0],['hola',2])
  assert.equal(analyzeText('').diversity,0)
})
test('JSON formatting and parsing failures', () => {
  assert.equal(transformJSON('{"a": 3}',true),'{"a":3}')
  assert.equal(transformJSON('{"a":3}'),'{\n  "a": 3\n}')
  assert.throws(() => transformJSON('{oops}'))
})
test('threshold, inversion and transparent pixels', () => {
  const pixels = new Uint8ClampedArray([0,0,0,255,255,255,255,255,0,0,0,0])
  assert.deepEqual([...processPixels(pixels,3,1,'threshold',128)], [0,0,0,255,255,255,255,255,255,255,255,255])
  assert.deepEqual([...processPixels(pixels,3,1,'invert')],[255,255,255,255,0,0,0,255,0,0,0,255])
  assert.throws(()=> processPixels(pixels,1,1))
})
test('Sobel marks a sharp boundary and keeps a uniform field white', () => {
  const a = new Uint8ClampedArray(3*3*4)
  for (let i=0;i<9;i++) a.set(i%3===0 ? [0,0,0,255] : [255,255,255,255],i*4)
  const edges = processPixels(a,3,3,'edges',100)
  assert.equal(edges[4*4],0)
  const uniform = new Uint8ClampedArray(3*3*4).fill(255)
  assert.ok(processPixels(uniform,3,3,'edges',100).every(v=>v===255))
})
test('palette ignores transparency and returns representative distinct colors', () => {
  const a = new Uint8ClampedArray([255,0,0,255,255,0,0,255,0,0,255,255,0,255,0,0])
  assert.deepEqual(extractPalette(a),['#FF0000','#0000FF'])
  assert.deepEqual(extractPalette(new Uint8ClampedArray([0,0,0,0])),[])
})
test('sorting frames preserve input and finish sorted in both algorithms', () => {
  const input = [4,2,2,1,9,0]
  for (const method of ['bubble','insertion']) {
    const frames = sortFrames(input,method)
    assert.deepEqual(frames.at(-1).values,[0,1,2,2,4,9])
    assert.deepEqual(frames[0].values,input)
    assert.ok(frames.at(-1).comparisons > 0)
    assert.deepEqual(input,[4,2,2,1,9,0])
    assert.deepEqual(sortFrames([],method).at(-1).values,[])
  }
})
test('Bash prompt generated for each palette is valid shell syntax', () => {
  for (const theme of ['barbie','deco','terminal']) for (const branch of [true,false]) for (const venv of [true,false]) {
    const script=makeBashPrompt(theme,branch,venv)
    assert.ok(script.includes("PS1='"))
    assert.equal(script.includes('$(mel_branch)'),branch)
    assert.equal(script.includes('$(mel_venv)'),venv)
    execFileSync('bash',['-n'],{input:script})
  }
})
test('regex worker matches input and reports malformed patterns', () => {
  const code=readFileSync(new URL('../src/utils/backroomRegex.worker.mjs',import.meta.url),'utf8')
  let result
  const self={postMessage:data=>{result=data}}
  vm.runInNewContext(code,{self})
  self.onmessage({data:{pattern:'[A-Z][a-z]+',flags:'',text:'Mel Langhoff'}})
  assert.equal(result.matches.length,2)
  assert.equal(result.matches[0].text,'Mel')
  self.onmessage({data:{pattern:'(',flags:'g',text:'Mel'}})
  assert.ok(result.error)
  self.onmessage({data:{pattern:'.',flags:'g',text:'a'.repeat(201)}})
  assert.equal(result.matches.length,200)
  assert.equal(result.capped,true)
})
