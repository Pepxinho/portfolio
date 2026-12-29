import { useEffect, useRef, useState } from 'react'

// Carrete de capturas con flechas, miniaturas, teclado y deslizamiento en el celular.
export default function Carousel({ images, title }) {
  const [index, setIndex] = useState(0)
  const touchX = useRef(null)
  const count = images.length
  const go = (i) => setIndex((i + count) % count)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(index + 1)
      if (e.key === 'ArrowLeft') go(index - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (count === 0) return null

  return (
    <div aria-roledescription="carrete" aria-label={`Imágenes de ${title}`}>
      <div
        className="car"
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1))
          touchX.current = null
        }}
      >
        <div className="track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {images.map((img, i) => (
            <figure key={img.src} aria-hidden={i !== index}>
              <img src={img.src} alt={img.caption} loading={i === 0 ? 'eager' : 'lazy'} />
            </figure>
          ))}
        </div>
        {count > 1 && (
          <>
            <button type="button" className="arr prev" onClick={() => go(index - 1)} aria-label="Imagen anterior">‹</button>
            <button type="button" className="arr next" onClick={() => go(index + 1)} aria-label="Imagen siguiente">›</button>
          </>
        )}
      </div>
      <div className="car-meta">
        <span>{images[index].caption}</span>
        <span className="cnt">{index + 1} / {count}</span>
      </div>
      {count > 1 && (
        <div className="thumbs">
          {images.map((img, i) => (
            <button key={img.src} type="button" className={i === index ? 'on' : ''} onClick={() => go(i)} aria-label={`Ver imagen ${i + 1}`}>
              <img src={img.src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
