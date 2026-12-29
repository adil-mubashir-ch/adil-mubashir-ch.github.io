import { useEffect, useRef, useState } from 'react'
import { PageHead } from '../components/Bits'
import { ART } from '../data/art'
import { LINKS } from '../data/links'

function Art() {
  const [open, setOpen] = useState<number | null>(null)
  const box = useRef<HTMLDialogElement>(null)
  const piece = open === null ? null : ART[open]

  useEffect(() => {
    if (open !== null && !box.current?.open) box.current?.showModal()
  }, [open])

  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + ART.length) % ART.length))

  return (
    <div className="gallery-page">
      <PageHead title="Art" colors={['#4fe0f5', '#14ade8', '#55a866', '#ffcf33', '#d9a6dd']}>
        Landscapes, anime and big skies. I post them as <a href={LINKS.instagram}>heusc.artist on Instagram</a>, often with the colours I used underneath.
      </PageHead>
      <ul className="wrap gallery">
        {ART.map((p, i) => (
          <li key={p.file}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`Open ${p.name}`}>
              <img src={`/art/${p.file}-s.webp`} width={p.w} height={p.h} alt="" loading={i < 4 ? 'eager' : 'lazy'} />
              <img className="pencil" src={`/art/${p.file}-p.webp`} width={p.w} height={p.h} alt="" loading={i < 4 ? 'eager' : 'lazy'} />
            </button>
            <p>{p.name}</p>
            <p className="quiet">{p.date}</p>
          </li>
        ))}
      </ul>
      <dialog
        ref={box} className="light" aria-label="Painting"
        onClose={() => setOpen(null)}
        onClick={(e) => { if (e.target === box.current) box.current?.close() }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}
      >
        {piece && (
          <figure>
            <img src={`/art/${piece.file}.webp`} width={piece.w} height={piece.h} alt={piece.name} />
            <figcaption>
              <span>{piece.name}, {piece.date}. <a href={`https://www.instagram.com/p/${piece.post}/`}>See the post</a></span>
              <span className="btns">
                <button type="button" onClick={() => step(-1)}>Previous</button>
                <button type="button" onClick={() => step(1)}>Next</button>
                <button type="button" onClick={() => box.current?.close()}>Close</button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </div>
  )
}

export default Art
