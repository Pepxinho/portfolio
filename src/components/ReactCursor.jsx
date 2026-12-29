import { useEffect, useRef, useState } from 'react'

const logo = `${import.meta.env.BASE_URL}icons/react.svg`
const TARGET = '.proj:not(.soon)'

// Reemplaza el puntero por el logo de React girando cuando pasás o hacés clic sobre un proyecto.
// En pantallas táctiles aparece un momento donde tocaste.
export default function ReactCursor() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [pressing, setPressing] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    if (fine) document.documentElement.classList.add('rc-enabled')

    const move = (x, y) => {
      if (ref.current) ref.current.style.transform = `translate(${x}px, ${y}px)`
    }
    let touchTimer

    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      move(e.clientX, e.clientY)
      setVisible(Boolean(e.target.closest?.(TARGET)) && !document.querySelector('.modal'))
    }
    const onDown = (e) => {
      if (!e.target.closest?.(TARGET) || document.querySelector('.modal')) return
      move(e.clientX, e.clientY)
      setPressing(true)
      if (e.pointerType === 'touch') {
        setVisible(true)
        clearTimeout(touchTimer)
        touchTimer = setTimeout(() => { setVisible(false); setPressing(false) }, 700)
      }
    }
    const onUp = (e) => {
      if (e.pointerType !== 'touch') setPressing(false)
      // Si se abrió la vista ampliada, el logo se esconde sin esperar a que muevas el mouse.
      setTimeout(() => { if (document.querySelector('.modal')) { setVisible(false); setPressing(false) } }, 60)
    }
    const onLeave = () => setVisible(false)

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.addEventListener('mouseleave', onLeave)
    return () => {
      clearTimeout(touchTimer)
      document.documentElement.classList.remove('rc-enabled')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div ref={ref} className={`react-cursor ${visible ? 'visible' : ''} ${pressing ? 'pressing' : ''}`} aria-hidden="true">
      <div className="rc-inner">
        <span className="rc-ring" />
        <img src={logo} alt="" />
      </div>
    </div>
  )
}
