import React from 'react'
import { createRoot } from 'react-dom/client'
import { animate, inView, stagger } from 'framer-motion'
import BlurText from './bits/BlurText'
import ShinyText from './bits/ShinyText'

const hero = document.querySelector('h1 > span')
const title = document.querySelector('#servicios h2')
createRoot(hero).render(
  <ShinyText text={hero.textContent} color="#0099ac" shineColor="#035a7a" trigger="view" speed={1.3} />
)
createRoot(title).render(
  <BlurText text={title.textContent} direction="bottom" distance={10} blur={4} delay={65} stepDuration={0.19} />
)

const timing = { duration: 0.32, ease: [0.2, 0.7, 0.3, 1] }
inView('.grid', () => {
  animate('.product:not([hidden])', { opacity: [0.35, 1], y: [12, 0] },
    { ...timing, delay: stagger(0.035) })
})
inView('.services', () => {
  animate('.services article', { opacity: [0.3, 1], y: [14, 0] },
    { ...timing, delay: stagger(0.07) })
})

const dialog = document.querySelector('dialog')
new MutationObserver(() => {
  if (dialog.open) animate(dialog, { opacity: [0, 1], scale: [0.97, 1] }, { ...timing, duration: 0.19 })
}).observe(dialog, { attributes: true, attributeFilter: ['open'] })
