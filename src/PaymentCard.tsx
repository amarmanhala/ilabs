import { useEffect, useId, useRef } from 'react'
import { scroll, springValue } from 'motion'
import { Camera, CanvasTexture, Color, Mesh, PlaneGeometry, Scene, ShaderMaterial, WebGLRenderer } from 'three'
import { vertexShader, fragmentShader } from './cardShader'
import './PaymentCard.css'

// Only the glyph coverage is stored here. The shader supplies the steel finish.
function createVisaMask() {
  const mask = document.createElement('canvas')
  mask.width = 1024
  mask.height = 512
  const ctx = mask.getContext('2d')!
  ctx.fillStyle = 'white'
  // Outlines in the reference image's coordinate system.
  const visa = new Path2D(`
    M29 28.3 H57 Q63 28.3 64.5 35 L72.8 72.5 L89.4 28.3 H107.4 L80.3 92.8
    H62.4 L48.3 37.8 C47.5 34.6 38 31.6 29 29.8 Z
    M114.5 27.8 H131.4 L120.5 92.6 H103.6 Z
    M183.4 30.1 L180.6 43.7 C174 40.6 158.6 38.1 156.8 45.3
    C154.7 53.6 182.6 54.1 180.4 73.5 C178.4 91.4 155.1 98.7 131.8 90.7
    L134.5 76.2 C144.6 81.4 160.5 82.8 162.3 74.9
    C164.6 66.2 137.6 65.2 138.7 48.1 C139.6 31.1 161.2 22.4 183.4 30.1 Z
    M179.4 92.8 L205.2 33.2 Q207.1 28.3 212.4 28.3 H226.7 L240.5 92.8
    H224.8 L222.7 83.2 H200.8 L197.1 92.8 Z
    M205.7 70.2 H219.9 L214.8 46 Z
  `)
  const left = 52
  ctx.save()
  ctx.translate(left, 18)
  ctx.scale(4.35, 4.35)
  ctx.translate(-29, -27)
  ctx.fill(visa, 'evenodd')
  ctx.restore()
  ctx.font = 'italic 128px Arial, sans-serif'
  const label = 'Signature'
  ctx.fillText(label, left + ctx.measureText(label).actualBoundingBoxLeft, 458)
  return new CanvasTexture(mask)
}

export default function PaymentCard({
  label = 'AXIA Visa Signature black steel card with diagonal pinstripes and a silver chip',
  stripeSpacing = 1.25,
  stripeContrast = 0.65,
  baseColor = '#101010',
  highlightStrength = 0.12,
} = {}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const metal = useId()

  useEffect(() => {
    const node = canvas.current!
    const container = card.current!
    const renderer = new WebGLRenderer({ canvas: node, alpha: true })
    const camera = new Camera()
    const scene = new Scene()
    const geometry = new PlaneGeometry(2, 2)
    const visaMask = createVisaMask()
    const uniforms = {
      visaMask: { value: visaMask },
      spacing: { value: stripeSpacing },
      contrast: { value: stripeContrast },
      baseColor: { value: new Color(baseColor) },
      strength: { value: highlightStrength },
      offset: { value: 0 },
      sweep: { value: -80 },
    }
    const material = new ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true })
    scene.add(new Mesh(geometry, material))

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    const previewMotion = new URLSearchParams(location.search).get('motion') === 'on'
    const motionEnabled = () => !reducedMotion.matches || previewMotion
    const stage = container.closest<HTMLElement>('[data-card-stage]')
    const preview = stage?.classList.contains('card-preview')
    // One damped value keeps the face, chip and shader on the same frame.
    const progress = springValue<number>(0, { stiffness: 240, damping: 31, mass: 0.85 })
    function draw() {
      const t = motionEnabled() ? progress.get() : 0
      container.parentElement?.style.setProperty('--card-progress', String(t))
      const eased = t * t * (3 - 2 * t)
      const scale = preview ? .68 + .32 * eased : 1 + .65 * eased
      container.style.setProperty('--card-scale', String(motionEnabled() ? scale : 1))
      uniforms.sweep.value = -60 + t * 120
      uniforms.offset.value = 6 * Math.sin(t * Math.PI)
      renderer.render(scene, camera)
    }
    const unsubscribe = progress.on('change', draw)
    let stopScroll: (() => void) | undefined
    function trackScroll() {
      stopScroll?.()
      stage?.toggleAttribute('data-motion-enabled', motionEnabled())
      progress.jump(0)
      if (stage && motionEnabled()) {
        stopScroll = scroll(value => progress.set(value), {
          target: stage,
          offset: ['start start', 'end end'],
        })
      }
      draw()
    }
    function resize() {
      const resolution = devicePixelRatio * (preview ? 1 : 1.65)
      renderer.setDrawingBufferSize(node.clientWidth, node.clientHeight, Math.min(resolution, 4))
      draw()
    }
    const observer = new ResizeObserver(resize)
    observer.observe(node)
    window.addEventListener('resize', resize)
    if (stage) observer.observe(stage)
    reducedMotion.addEventListener('change', trackScroll)
    node.addEventListener('webglcontextrestored', resize)
    resize()
    trackScroll()
    return () => {
      stopScroll?.()
      stage?.removeAttribute('data-motion-enabled')
      unsubscribe()
      progress.destroy()
      observer.disconnect()
      window.removeEventListener('resize', resize)
      reducedMotion.removeEventListener('change', trackScroll)
      node.removeEventListener('webglcontextrestored', resize)
      geometry.dispose()
      visaMask.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [stripeSpacing, stripeContrast, baseColor, highlightStrength])

  return (
    <div ref={card} className="payment-card" role="img" aria-label={label}>
      <div className="card-face">
      <canvas ref={canvas} />
      <svg viewBox="0 0 108 96" aria-hidden="true" stroke="#242c29" strokeWidth="1.4">
        <linearGradient id={metal} x2="0.65" y2="1">
          <stop stopColor="#8c908a" />
          <stop offset=".32" stopColor="#575e5b" />
          <stop offset=".72" stopColor="#a6aea6" />
          <stop offset="1" stopColor="#d6d8ce" />
        </linearGradient>
        <rect x="1" y="1" width="106" height="94" rx="14" fill={`url(#${metal})`} />
        <path fill="none" d="M1 19H29Q36 19 36 27V73Q36 79 44 80L52 82V95
          M56 95V82L64 80Q72 79 72 72V45Q72 40 77 40H107
          M1 39H36M1 59H36M2 77H37M72 58H107M71 76H107
          M36 25Q36 18 46 18H62Q69 18 72 24Q72 19 78 19H107M53 1V18" />
      </svg>
      </div>
    </div>
  )
}
