// Al pasar a otra página, empieza desde arriba. Con el botón "atrás" del navegador
// se respeta donde estaba, y los enlaces con #ancla van a su sección.
import { useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

export function IrArriba() {
  const { pathname, hash } = useLocation()
  const tipo = useNavigationType()
  useLayoutEffect(() => {
    if (tipo !== 'POP' && !hash) window.scrollTo(0, 0)
  }, [pathname]) // eslint-disable-line react-hooks/exhaustive-deps
  return null
}
