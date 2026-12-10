import { useEffect, useRef, useState } from 'react'

const BEST_KEY = 'cheez-run-best'

interface Obstacle {
  x: number
  y: number
  w: number
  h: number
  kind: 'can' | 'box'
}

/** Tiny one-button runner: jump the slice over the empties. */
export default function CheezRun() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(0)

  useEffect(() => {
    const cv = canvasRef.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return

    // Phones get a narrower, taller field so the slice isn't microscopic.
    if (cv.clientWidth > 0 && cv.clientWidth < 520) {
      cv.width = 420
      cv.height = 220
    }
    const W = cv.width
    const H = cv.height
    const ground = H - 40

    let bestScore = 0
    try {
      bestScore = parseInt(localStorage.getItem(BEST_KEY) || '0', 10) || 0
    } catch {
      /* storage unavailable: keep best in memory */
    }
    setBest(bestScore)

    let player = { x: 70, y: ground, vy: 0, s: 30, onGround: true }
    let obstacles: Obstacle[] = []
    let speed = 4.2
    let points = 0
    let spawnIn = 70
    let state: 'idle' | 'run' | 'over' = 'idle'
    let raf = 0
    let visible = false

    function reset() {
      player = { x: 70, y: ground, vy: 0, s: 30, onGround: true }
      obstacles = []
      speed = 4.2
      points = 0
      spawnIn = 70
      setScore(0)
    }

    function spawn() {
      const kind: Obstacle['kind'] = Math.random() < 0.5 ? 'can' : 'box'
      const h = kind === 'can' ? 26 : 34
      const w = kind === 'can' ? 16 : 30
      obstacles.push({ x: W + 10, y: ground - h, w, h, kind })
    }

    function hit(a: { x: number; y: number; w: number; h: number }, b: Obstacle) {
      return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
    }

    function draw() {
      if (!ctx) return
      ctx.clearRect(0, 0, W, H)
      ctx.strokeStyle = '#2a2a33'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(0, ground + 2)
      ctx.lineTo(W, ground + 2)
      ctx.stroke()

      const p = player
      ctx.save()
      ctx.translate(p.x, p.y - p.s)
      ctx.fillStyle = '#ffc81f'
      ctx.beginPath()
      ctx.moveTo(p.s / 2, 0)
      ctx.lineTo(0, p.s)
      ctx.lineTo(p.s, p.s)
      ctx.closePath()
      ctx.fill()
      ctx.fillStyle = '#e4382a'
      ctx.beginPath()
      ctx.arc(p.s * 0.38, p.s * 0.55, 2.6, 0, 7)
      ctx.fill()
      ctx.beginPath()
      ctx.arc(p.s * 0.62, p.s * 0.66, 2.6, 0, 7)
      ctx.fill()
      ctx.fillStyle = '#17b8a6'
      ctx.beginPath()
      ctx.arc(p.s * 0.5, p.s * 0.8, 2.2, 0, 7)
      ctx.fill()
      ctx.restore()

      for (const o of obstacles) {
        if (o.kind === 'can') {
          ctx.fillStyle = '#b7ad97'
          ctx.fillRect(o.x, o.y, o.w, o.h)
          ctx.fillStyle = '#e4382a'
          ctx.fillRect(o.x, o.y + o.h * 0.35, o.w, 5)
        } else {
          ctx.fillStyle = '#8a6a43'
          ctx.fillRect(o.x, o.y, o.w, o.h)
          ctx.strokeStyle = '#5e4729'
          ctx.lineWidth = 2
          ctx.strokeRect(o.x + 0.5, o.y + 0.5, o.w - 1, o.h - 1)
        }
      }

      if (state !== 'run') {
        ctx.fillStyle = 'rgba(13,13,16,.78)'
        ctx.fillRect(0, 0, W, H)
        ctx.textAlign = 'center'
        ctx.fillStyle = '#ffc81f'
        ctx.font = '30px Anton, Impact, sans-serif'
        ctx.fillText(state === 'over' ? 'LAST CALL' : 'CHEEZ RUN', W / 2, H / 2 - 8)
        ctx.fillStyle = '#f6efdf'
        ctx.font = '14px Archivo, sans-serif'
        ctx.fillText(
          state === 'over' ? `Score ${points}  ·  tap to run it back` : 'Tap, click or hit space to start',
          W / 2,
          H / 2 + 18
        )
      }
    }

    function loop() {
      if (state !== 'run') return
      player.vy += 0.6
      player.y += player.vy
      if (player.y >= ground) {
        player.y = ground
        player.vy = 0
        player.onGround = true
      }
      spawnIn -= 1
      if (spawnIn <= 0) {
        spawn()
        spawnIn = Math.max(45, 95 - points * 0.6 + Math.random() * 40)
      }
      const box = { x: player.x, y: player.y - player.s, w: player.s, h: player.s }
      for (let i = obstacles.length - 1; i >= 0; i--) {
        obstacles[i].x -= speed
        if (hit(box, obstacles[i])) {
          state = 'over'
          if (points > bestScore) {
            bestScore = points
            setBest(bestScore)
            try {
              localStorage.setItem(BEST_KEY, String(bestScore))
            } catch {
              /* ignore */
            }
          }
          draw()
          return
        }
        if (obstacles[i].x + obstacles[i].w < 0) {
          obstacles.splice(i, 1)
          points += 1
          setScore(points)
          speed += 0.04
        }
      }
      draw()
      raf = requestAnimationFrame(loop)
    }

    function press() {
      if (state === 'run') {
        if (player.onGround) {
          player.vy = -11.5
          player.onGround = false
        }
        return
      }
      reset()
      state = 'run'
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(loop)
    }

    function onPointer(e: Event) {
      e.preventDefault()
      press()
    }

    function onKey(e: KeyboardEvent) {
      if (e.code !== 'Space' && e.key !== ' ') return
      // Only take over the space bar while the game is on screen and the
      // visitor isn't typing somewhere.
      const target = e.target as HTMLElement | null
      const typing = !!target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(target.tagName))
      if (!visible || typing) return
      e.preventDefault()
      press()
    }

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting)
      },
      { threshold: 0.5 }
    )
    observer.observe(cv)

    cv.addEventListener('mousedown', onPointer)
    cv.addEventListener('touchstart', onPointer, { passive: false })
    window.addEventListener('keydown', onKey)
    draw()
    // Redraw the idle card once the display fonts have loaded.
    document.fonts?.ready.then(() => {
      if (state !== 'run') draw()
    })

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      cv.removeEventListener('mousedown', onPointer)
      cv.removeEventListener('touchstart', onPointer)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <div className="gamebox">
      <canvas ref={canvasRef} width={700} height={240} aria-label="Cheez Run, a one-button jumping game" />
      <div className="ghint">
        Tap or space to jump &nbsp;·&nbsp; Score {score} &nbsp;·&nbsp; Best {best}
      </div>
    </div>
  )
}
