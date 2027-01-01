// Shared by the Genuary 2027 sketches, and loaded after p5.min.js (p5.js 2) and before
// sketch.js. A small version of lib/kit.js from github.com/ursooperduper/genuary: it seeds
// p5's randomness and adds two keys.
//
//   P  save a full-size PNG, with the day and seed in its name
//   R  reload with a new seed
//
// Add ?seed=123 to a page's address to get the same picture back. Sketches can read it as SEED.

const SEED = (() => {
  const fromUrl = new URLSearchParams(location.search).get('seed')
  return /^\d{1,9}$/.test(fromUrl ?? '') ? Number(fromUrl) : Math.floor(Math.random() * 1000000)
})()

;(() => {
  const day = location.pathname.match(/\/genuary-2027\/(\d+)/)?.[1] ?? 'sketch'
  let sketch

  p5.registerAddon((p5, fn, lifecycles) => {
    lifecycles.presetup = function () {
      sketch = this
      this.randomSeed(SEED)
      this.noiseSeed(SEED)
    }
  })

  const shortcuts = {
    p: () => sketch.saveCanvas(`genuary-2027-day-${day}-seed-${SEED}`, 'png'),
    r: () => {
      location.search = `?seed=${Math.floor(Math.random() * 1000000)}`
    }
  }

  window.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return
    if (event.target.closest?.('input, textarea, select')) return
    if (!sketch?.canvas) return
    shortcuts[event.key.toLowerCase()]?.()
  })
})()
