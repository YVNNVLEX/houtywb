'use client'
import React, { useEffect } from 'react'
import type { FollowCursorProps } from '../utils/interface'

const RADIUS_DEFAULT = 10
const RADIUS_HOVER   = 38
const LAG            = 10    // inertie du suivi
const LERP           = 0.10  // vitesse d'interpolation radius / alpha

const FollowCursor: React.FC<FollowCursorProps> = ({
  color = '#323232a6',
  zIndex,
}) => {
  useEffect(() => {
    let canvas: HTMLCanvasElement
    let ctx: CanvasRenderingContext2D | null
    let raf: number
    let W = window.innerWidth
    let H = window.innerHeight

    // Position cible (souris) et position interpolée (affichage)
    const mouse = { x: W / 2, y: H / 2 }
    let px = W / 2
    let py = H / 2

    // État courant interpolé
    let radius = RADIUS_DEFAULT
    let alpha  = 1
    let isHovering = false

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    // ── Boucle de rendu ──────────────────────────────────────────────────
    const loop = () => {
      raf = requestAnimationFrame(loop)
      if (!ctx) return

      // Lerp position (inertie)
      px += (mouse.x - px) / LAG
      py += (mouse.y - py) / LAG

      // Lerp radius et alpha vers les valeurs cibles
      const targetRadius = isHovering ? RADIUS_HOVER   : RADIUS_DEFAULT
      const targetAlpha  = isHovering ? 0.18           : 1
      radius += (targetRadius - radius) * LERP
      alpha  += (targetAlpha  - alpha)  * LERP

      ctx.clearRect(0, 0, W, H)
      ctx.globalAlpha = alpha
      ctx.fillStyle   = color
      ctx.beginPath()
      ctx.arc(px, py, radius, 0, 2 * Math.PI)
      ctx.fill()
      ctx.closePath()
      ctx.globalAlpha = 1
    }

    // ── Handlers ─────────────────────────────────────────────────────────
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }

    // Détection via event delegation : survol d'un élément interactif ?
    const onMouseOver = (e: MouseEvent) => {
      isHovering = !!(e.target as Element).closest('a, button, [role="button"]')
    }

    const onResize = () => {
      W = window.innerWidth
      H = window.innerHeight
      if (canvas) { canvas.width = W; canvas.height = H }
    }

    // ── Init / destroy ───────────────────────────────────────────────────
    const init = () => {
      if (prefersReducedMotion.matches) return

      canvas      = document.createElement('canvas')
      ctx         = canvas.getContext('2d')
      canvas.width  = W
      canvas.height = H
      Object.assign(canvas.style, {
        position:      'fixed',
        top:           '0',
        left:          '0',
        pointerEvents: 'none',
        zIndex:        zIndex?.toString() ?? '',
      })
      document.body.appendChild(canvas)
      document.body.style.cursor = 'none'

      window.addEventListener  ('mousemove', onMouseMove)
      window.addEventListener  ('resize',    onResize)
      document.addEventListener('mouseover', onMouseOver)
      loop()
    }

    const destroy = () => {
      cancelAnimationFrame(raf)
      if (canvas) canvas.remove()
      window.removeEventListener  ('mousemove', onMouseMove)
      window.removeEventListener  ('resize',    onResize)
      document.removeEventListener('mouseover', onMouseOver)
    }

    prefersReducedMotion.onchange = () =>
      prefersReducedMotion.matches ? destroy() : init()

    init()
    return destroy
  }, [color, zIndex])

  return null
}

export default FollowCursor
