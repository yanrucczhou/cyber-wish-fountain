import { useEffect, useRef, useCallback } from 'react'

// Canvas-based particle system — each wish category spawns different particles
export default function ParticleSystem({ category, active }) {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const animRef = useRef(null)
  const activeRef = useRef(active)

  useEffect(() => { activeRef.current = active }, [active])

  const spawnParticle = useCallback((canvas, cat) => {
    const cx = canvas.width / 2
    const cy = canvas.height * 0.55

    const configs = {
      wealth: () => {
        // Random: coin, banknote, or gold sparkle
        const type = Math.random() < 0.4 ? 'coin' : Math.random() < 0.5 ? 'note' : 'sparkle'
        return {
          type,
          x: cx + (Math.random() - 0.5) * 200,
          y: cy,
          vx: (Math.random() - 0.5) * 4,
          vy: -(Math.random() * 8 + 4),
          gravity: 0.18,
          life: 1,
          decay: 0.008 + Math.random() * 0.006,
          size: type === 'coin' ? 10 + Math.random() * 8 : type === 'note' ? [20 + Math.random() * 12, 10 + Math.random() * 6] : 3 + Math.random() * 4,
          color: ['#FFD700', '#D4AF6A', '#FFC200', '#E5C87A'][Math.floor(Math.random() * 4)],
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.15,
        }
      },
      love: () => {
        const type = Math.random() < 0.45 ? 'heart' : Math.random() < 0.5 ? 'petal' : 'sparkle'
        return {
          type,
          x: cx + (Math.random() - 0.5) * 180,
          y: cy,
          vx: (Math.random() - 0.5) * 3.5,
          vy: -(Math.random() * 6 + 3),
          gravity: 0.1,
          life: 1,
          decay: 0.007 + Math.random() * 0.005,
          size: type === 'heart' ? 8 + Math.random() * 10 : type === 'petal' ? 5 + Math.random() * 8 : 3 + Math.random() * 3,
          color: ['#FF69B4', '#E8A0B0', '#FF1493', '#FFB6C1', '#C71585'][Math.floor(Math.random() * 5)],
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.08,
          sway: Math.random() * 0.5,
          swaySpeed: 0.02 + Math.random() * 0.02,
          swayPhase: Math.random() * Math.PI * 2,
          tick: 0,
        }
      },
      luck: () => {
        const type = Math.random() < 0.4 ? 'clover' : Math.random() < 0.5 ? 'star' : 'sparkle'
        return {
          type,
          x: cx + (Math.random() - 0.5) * 220,
          y: cy,
          vx: (Math.random() - 0.5) * 4.5,
          vy: -(Math.random() * 7 + 3.5),
          gravity: 0.12,
          life: 1,
          decay: 0.007 + Math.random() * 0.005,
          size: type === 'clover' ? 9 + Math.random() * 8 : type === 'star' ? 7 + Math.random() * 8 : 2 + Math.random() * 4,
          color: ['#5CDB95', '#00FF7F', '#7FFFD4', '#3CB371', '#98FF98'][Math.floor(Math.random() * 5)],
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.1,
        }
      },
      default: () => {
        return {
          type: 'sparkle',
          x: cx + (Math.random() - 0.5) * 160,
          y: cy,
          vx: (Math.random() - 0.5) * 3,
          vy: -(Math.random() * 6 + 3),
          gravity: 0.1,
          life: 1,
          decay: 0.009 + Math.random() * 0.007,
          size: 2 + Math.random() * 5,
          color: ['#A5BC91', '#CEE0BF', '#7FFFD4', '#C8E6C9'][Math.floor(Math.random() * 4)],
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.12,
        }
      },
    }

    return (configs[cat] || configs.default)()
  }, [])

  const drawCoin = (ctx, p) => {
    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.rotate(p.rotation)
    ctx.globalAlpha = p.life
    ctx.beginPath()
    ctx.ellipse(0, 0, p.size, p.size * Math.abs(Math.cos(p.rotation * 3)), 0, 0, Math.PI * 2)
    const grad = ctx.createRadialGradient(-p.size * 0.3, -p.size * 0.3, 0, 0, 0, p.size)
    grad.addColorStop(0, '#FFF3A0')
    grad.addColorStop(0.5, p.color)
    grad.addColorStop(1, '#8B7500')
    ctx.fillStyle = grad
    ctx.fill()
    ctx.strokeStyle = 'rgba(255,255,255,0.3)'
    ctx.lineWidth = 1
    ctx.stroke()
    ctx.restore()
  }

  const drawBanknote = (ctx, p) => {
    const [w, h] = p.size
    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.rotate(p.rotation)
    ctx.globalAlpha = p.life
    ctx.beginPath()
    ctx.rect(-w / 2, -h / 2, w, h)
    ctx.fillStyle = '#2D5016'
    ctx.fill()
    ctx.strokeStyle = '#4A8020'
    ctx.lineWidth = 1
    ctx.stroke()
    // Dollar sign
    ctx.fillStyle = '#6AAF30'
    ctx.font = `bold ${h * 0.8}px serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('$', 0, 0)
    ctx.restore()
  }

  const drawHeart = (ctx, p) => {
    const s = p.size
    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.rotate(p.rotation)
    ctx.globalAlpha = p.life
    ctx.beginPath()
    ctx.moveTo(0, s * 0.3)
    ctx.bezierCurveTo(0, 0, -s, 0, -s, -s * 0.5)
    ctx.bezierCurveTo(-s, -s * 1.2, 0, -s * 1.2, 0, -s * 0.6)
    ctx.bezierCurveTo(0, -s * 1.2, s, -s * 1.2, s, -s * 0.5)
    ctx.bezierCurveTo(s, 0, 0, 0, 0, s * 0.3)
    const grad = ctx.createRadialGradient(-s * 0.2, -s * 0.3, 0, 0, 0, s)
    grad.addColorStop(0, '#FFB6C1')
    grad.addColorStop(1, p.color)
    ctx.fillStyle = grad
    ctx.fill()
    ctx.restore()
  }

  const drawPetal = (ctx, p) => {
    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.rotate(p.rotation)
    ctx.globalAlpha = p.life
    ctx.beginPath()
    ctx.ellipse(0, 0, p.size * 0.5, p.size, 0, 0, Math.PI * 2)
    const grad = ctx.createLinearGradient(0, -p.size, 0, p.size)
    grad.addColorStop(0, '#FFE0EC')
    grad.addColorStop(1, p.color)
    ctx.fillStyle = grad
    ctx.fill()
    ctx.restore()
  }

  const drawClover = (ctx, p) => {
    const s = p.size * 0.6
    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.rotate(p.rotation)
    ctx.globalAlpha = p.life
    ctx.fillStyle = p.color
    // 4 circles = 4-leaf clover
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2
      ctx.beginPath()
      ctx.arc(Math.cos(angle) * s, Math.sin(angle) * s, s, 0, Math.PI * 2)
      ctx.fill()
    }
    // Stem
    ctx.strokeStyle = '#2D8B55'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(0, s)
    ctx.quadraticCurveTo(s * 0.5, s * 2, 0, s * 2.5)
    ctx.stroke()
    ctx.restore()
  }

  const drawStar = (ctx, p) => {
    const s = p.size
    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.rotate(p.rotation)
    ctx.globalAlpha = p.life
    ctx.beginPath()
    for (let i = 0; i < 5; i++) {
      const outerAngle = (i * Math.PI * 2) / 5 - Math.PI / 2
      const innerAngle = outerAngle + Math.PI / 5
      if (i === 0) ctx.moveTo(Math.cos(outerAngle) * s, Math.sin(outerAngle) * s)
      else ctx.lineTo(Math.cos(outerAngle) * s, Math.sin(outerAngle) * s)
      ctx.lineTo(Math.cos(innerAngle) * s * 0.4, Math.sin(innerAngle) * s * 0.4)
    }
    ctx.closePath()
    ctx.fillStyle = p.color
    ctx.shadowColor = p.color
    ctx.shadowBlur = s
    ctx.fill()
    ctx.restore()
  }

  const drawSparkle = (ctx, p) => {
    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.globalAlpha = p.life
    ctx.beginPath()
    ctx.arc(0, 0, p.size, 0, Math.PI * 2)
    ctx.fillStyle = p.color
    ctx.shadowColor = p.color
    ctx.shadowBlur = p.size * 3
    ctx.fill()
    ctx.restore()
  }

  const drawParticle = (ctx, p) => {
    switch (p.type) {
      case 'coin': drawCoin(ctx, p); break
      case 'note': drawBanknote(ctx, p); break
      case 'heart': drawHeart(ctx, p); break
      case 'petal': drawPetal(ctx, p); break
      case 'clover': drawClover(ctx, p); break
      case 'star': drawStar(ctx, p); break
      default: drawSparkle(ctx, p)
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    let spawnInterval = null
    let frame = 0

    const loop = () => {
      animRef.current = requestAnimationFrame(loop)
      frame++
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Spawn new particles when active
      if (activeRef.current && frame % 3 === 0) {
        const count = category === 'wealth' ? 3 : 2
        for (let i = 0; i < count; i++) {
          particlesRef.current.push(spawnParticle(canvas, category))
        }
      }

      // Update & draw particles
      particlesRef.current = particlesRef.current.filter(p => p.life > 0)
      for (const p of particlesRef.current) {
        p.x += p.vx
        p.vy += p.gravity
        p.y += p.vy
        p.rotation += p.rotSpeed
        p.life -= p.decay
        if (p.tick !== undefined) p.tick++
        if (p.sway) {
          p.x += Math.sin(p.swayPhase + (p.tick || 0) * p.swaySpeed) * p.sway
        }
        drawParticle(ctx, p)
      }
    }

    loop()
    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', resize)
      particlesRef.current = []
    }
  }, [category, spawnParticle])

  // Burst on activation
  useEffect(() => {
    if (!active || !canvasRef.current) return
    const canvas = canvasRef.current
    const burstCount = 40
    for (let i = 0; i < burstCount; i++) {
      setTimeout(() => {
        particlesRef.current.push(spawnParticle(canvas, category))
      }, i * 30)
    }
  }, [active, category, spawnParticle])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-10"
      style={{ mixBlendMode: 'screen' }}
    />
  )
}
