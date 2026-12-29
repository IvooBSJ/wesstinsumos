import '@fontsource-variable/manrope/index.css'
import '@fontsource-variable/dm-sans/index.css'
import './style.css'
import { createIcons, ArrowDown, ArrowUpRight, Menu, Search, X,
  ArrowUp, PackageCheck, MessagesSquare, ClipboardList,
  LayoutGrid, Hand, ShieldPlus, Bandage, Syringe, Stethoscope } from 'lucide'
import { products } from './products.js'

const nav = document.querySelector('nav')
const menu = document.querySelector('#menu')
const filters = document.querySelector('.filters')
const grid = document.querySelector('.grid')
const search = document.querySelector('input[type="search"]')
const empty = document.querySelector('.empty')
const modal = document.querySelector('dialog')
const categories = {
  Todos: 'layout-grid', Guantes: 'hand', 'Barbijos y cofias': 'shield-plus',
  Curación: 'bandage', Descartables: 'syringe', Diagnóstico: 'stethoscope'
}
let selected = 'Todos'

function setMenu(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', open)
}

menu.onclick = () => {
  const open = !nav.classList.contains('open')
  setMenu(open)
  if (open) nav.querySelector('a').focus({ preventScroll: true })
}
nav.addEventListener('focusout', event => {
  if (!nav.contains(event.relatedTarget) && event.relatedTarget !== menu) setMenu(false)
})
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})

const sections = Array.from(nav.querySelectorAll('a'), link => ({
  link, section: document.querySelector(link.hash)
}))
function highlightSection() {
  const atEnd = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 2
  let active = sections.findLast(item => item.section.getBoundingClientRect().top <= 115)
  if (atEnd) {
    // En pantallas altas, las dos últimas secciones comparten el final del desplazamiento.
    const target = sections.find(item => item.link.hash === location.hash)
    active = target && target.section.getBoundingClientRect().top >= 68 ? target : sections.at(-1)
  }
  for (const item of sections) {
    if (item === active) item.link.setAttribute('aria-current', 'location')
    else item.link.removeAttribute('aria-current')
  }
}
window.addEventListener('scroll', highlightSection, { passive: true })
window.addEventListener('hashchange', highlightSection)
window.addEventListener('resize', highlightSection)

function showProduct(product) {
  modal.querySelector('img').src = '/productos/' + product.image + '.webp'
  modal.querySelector('h2').textContent = product.name
  modal.querySelector('strong').textContent = product.summary
  modal.querySelector('p').textContent = product.detail
  const message = 'Hola Westt Insumos, ¿me pasarían precio y disponibilidad de ' + product.name + ' (' + product.summary + ')?'
  modal.querySelector('a').href = 'https://wa.me/5493625306699?text=' + encodeURIComponent(message)
  modal.showModal()
}
modal.querySelector('.close').onclick = () => modal.close()
modal.onclick = event => {
  if (event.target === modal) modal.close()
}

for (const [name, icon] of Object.entries(categories)) {
  const button = document.createElement('button')
  button.innerHTML = '<i data-lucide="' + icon + '"></i>' + name
  button.onclick = () => {
    selected = name
    updateResults()
  }
  filters.append(button)
}

const cards = products.map(product => {
  const card = document.createElement('button')
  card.className = 'product'
  card.setAttribute('aria-haspopup', 'dialog')
  card.innerHTML = `
    <span class="photo"><img src="/productos/${product.image}.webp" alt="" loading="lazy" /></span>
    <span class="description">
      <strong>${product.name}</strong>
      <span>${product.summary}</span>
      <i data-lucide="arrow-up-right"></i>
    </span>`
  card.onclick = () => showProduct(product)
  grid.append(card)
  return card
})

function normalize(value) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
}

function updateResults() {
  const words = normalize(search.value.trim()).split(/\s+/)
  let count = 0
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', button.textContent === selected)
  }
  products.forEach(({name, category, summary, detail}, index) => {
    const text = normalize([name, category, summary, detail].join(' '))
    const matches = (selected === 'Todos' || selected === category) && words.every(word => text.includes(word))
    cards[index].hidden = !matches
    if (matches) count++
  })
  empty.hidden = count > 0
  document.querySelector('[role="status"]').textContent = count === 1 ? '1 producto' : count + ' productos'
  highlightSection()
}
search.oninput = updateResults
empty.querySelector('button').onclick = () => {
  search.value = ''
  selected = 'Todos'
  updateResults()
  search.focus()
}

createIcons({ icons: { ArrowDown, ArrowUpRight, Menu, Search, X,
  ArrowUp, PackageCheck, MessagesSquare, ClipboardList,
  LayoutGrid, Hand, ShieldPlus, Bandage, Syringe, Stethoscope } })
updateResults()

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) import('./effects.jsx')
