import { useEffect, useRef, useState } from 'react'

// Carrete de imágenes con flechas, puntos, miniaturas, teclado y deslizamiento en el celular.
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
    <div className="carousel" aria-roledescription="carrete" aria-label={`Imágenes de ${title}`}>
      <div
        className="carousel-viewport"
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1))
          touchX.current = null
        }}
      >
        <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {images.map((img, i) => (
            <figure key={img.src} className="carousel-slide" aria-hidden={i !== index}>
              <img src={img.src} alt={img.caption} loading={i === 0 ? 'eager' : 'lazy'} />
            </figure>
          ))}
        </div>
        {count > 1 && (
          <>
            <button type="button" className="carousel-arrow prev" onClick={() => go(index - 1)} aria-label="Imagen anterior">‹</button>
            <button type="button" className="carousel-arrow next" onClick={() => go(index + 1)} aria-label="Imagen siguiente">›</button>
          </>
        )}
      </div>
      <div className="carousel-meta">
        <p className="carousel-caption">{images[index].caption}</p>
        <span className="carousel-count">{index + 1} / {count}</span>
      </div>
      {count > 1 && (
        <div className="carousel-thumbs">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              className={i === index ? 'active' : ''}
              onClick={() => go(i)}
              aria-label={`Ver imagen ${i + 1}`}
            >
              <img src={img.src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
