// Grava o HTML da página dentro do #root, para buscadores e prévias de link que não executam JavaScript.
// Os componentes leem window e document ao renderizar, então um DOM simulado (jsdom) faz o papel do navegador.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { JSDOM } from 'jsdom'

const html = await readFile('dist/index.html', 'utf8')
const { window } = new JSDOM(html, { url: 'https://lucasherrero.vercel.app/' })
window.matchMedia ??= (query) => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} })
for (const nome of ['window', 'document', 'navigator', 'localStorage', 'matchMedia', 'HTMLElement', 'Node', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame']) {
  if (nome in window) Object.defineProperty(globalThis, nome, { value: window[nome], configurable: true, writable: true })
}
Object.defineProperty(window.navigator, 'languages', { value: ['pt-BR'] })
globalThis.IntersectionObserver ??= class { observe() {} unobserve() {} disconnect() {} }
globalThis.ResizeObserver ??= class { observe() {} unobserve() {} disconnect() {} }

try {
  const { renderizar } = await import('../dist-ssr/prerender.js')
  await writeFile('dist/index.html', html.replace('<div id="root"></div>', `<div id="root">${renderizar()}</div>`))
  console.log('index.html pré-renderizado')
} finally {
  await rm('dist-ssr', { recursive: true, force: true })
}
