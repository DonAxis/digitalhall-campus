// Reproduce una vez un efecto de pixelfx (hoja de sprites con fondo transparente,
// exportada con `node tools/render.mjs <id> --sheet` en herramientas/pixelfx).
import { useEffect, useRef } from 'react'

export const EFECTOS = {
  confeti: { src: '/fx/confetti.png', w: 200, h: 140, cuadros: 103, columnas: 9, fps: 30 },
  destello: { src: '/fx/collect-burst.png', w: 112, h: 108, cuadros: 42, columnas: 7, fps: 30 },
}

const cache = {}
const cargar = (src) => {
  if (!cache[src]) {
    cache[src] = new Promise((ok) => {
      const img = new Image()
      img.onload = () => ok(img)
      img.src = src
    })
  }
  return cache[src]
}
// Se precarga al importar, para que el primer acierto no espere la descarga.
Object.values(EFECTOS).forEach((e) => typeof window !== 'undefined' && cargar(e.src))

export function Sprite({ efecto, escala = 2, className = '' }) {
  const lienzo = useRef(null)
  const fx = EFECTOS[efecto]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let cuadroAnimacion
    let vivo = true
    cargar(fx.src).then((img) => {
      if (!vivo || !lienzo.current) return
      const ctx = lienzo.current.getContext('2d')
      ctx.imageSmoothingEnabled = false
      const inicio = performance.now()
      const pintar = (ahora) => {
        const i = Math.floor(((ahora - inicio) / 1000) * fx.fps)
        ctx.clearRect(0, 0, fx.w, fx.h)
        if (i >= fx.cuadros) return
        const x = (i % fx.columnas) * fx.w
        const y = Math.floor(i / fx.columnas) * fx.h
        ctx.drawImage(img, x, y, fx.w, fx.h, 0, 0, fx.w, fx.h)
        cuadroAnimacion = requestAnimationFrame(pintar)
      }
      cuadroAnimacion = requestAnimationFrame(pintar)
    })
    return () => {
      vivo = false
      cancelAnimationFrame(cuadroAnimacion)
    }
  }, [fx])

  return (
    <canvas
      ref={lienzo}
      width={fx.w}
      height={fx.h}
      aria-hidden="true"
      className={`pointer-events-none [image-rendering:pixelated] ${className}`}
      style={{ width: '100%', maxWidth: fx.w * escala, height: 'auto' }}
    />
  )
}
