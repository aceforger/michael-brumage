import { useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Books from './components/Books'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationFrameId
    let stars = []
    let planets = []

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    class Star {
      constructor() {
        this.reset()
        this.y = Math.random() * canvas.height
      }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = canvas.height + 5
        this.size = Math.random() * 2 + 0.5
        this.speedY = Math.random() * 0.3 + 0.1
        this.opacity = Math.random() * 0.6 + 0.2
        this.twinkle = Math.random() * Math.PI * 2
      }
      update() {
        this.y -= this.speedY
        this.twinkle += 0.03
        if (this.y < -5) this.reset()
      }
      draw(ctx) {
        const opacity = this.opacity * (0.5 + 0.5 * Math.sin(this.twinkle))
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 214, 10, ${opacity})`
        ctx.fill()
      }
    }

    class Planet {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 4 + 2
        this.opacity = Math.random() * 0.15 + 0.05
        this.color = Math.random() > 0.5 ? '58, 134, 255' : '255, 123, 0'
      }
      draw(ctx) {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`
        ctx.fill()
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${this.color}, ${this.opacity * 0.2})`
        ctx.fill()
      }
    }

    for (let i = 0; i < 40; i++) stars.push(new Star())
    for (let i = 0; i < 8; i++) planets.push(new Planet())

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      planets.forEach(p => p.draw(ctx))
      stars.forEach(s => { s.update(); s.draw(ctx) })
      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const dx = stars[i].x - stars[j].x
          const dy = stars[i].y - stars[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 60) {
            ctx.beginPath()
            ctx.moveTo(stars[i].x, stars[i].y)
            ctx.lineTo(stars[j].x, stars[j].y)
            ctx.strokeStyle = `rgba(255, 214, 10, ${0.04 * (1 - dist / 60)})`
            ctx.lineWidth = 0.3
            ctx.stroke()
          }
        }
      }
      animationFrameId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible')
      })
    }, { threshold: 0.1 })
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-cosmic-navy relative">
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" style={{ opacity: 0.6 }} />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Books />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}