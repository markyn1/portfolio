import { useCallback, useEffect, useRef, useState } from 'react'
import type { Project } from '../data/projects'

export function ProjectModal({ project: p, onClose }: { project: Project; onClose: () => void }) {
  const [idx, setIdx] = useState(0)
  const closeRef = useRef<HTMLButtonElement>(null)
  const n = p.images.length

  const go = useCallback((d: number) => setIdx((i) => (n ? (i + d + n) % n : 0)), [n])

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prevFocus?.focus()
    }
  }, [onClose, go])

  const img = p.images[idx]

  return (
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={p.title}>
        <button ref={closeRef} className="modal-x" onClick={onClose} aria-label="Fechar">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>

        <div className="modal-media">
          {img ? (
            <>
              <div className="shot-wrap">
                <div className="shot">
                  <div className="shot-bar" aria-hidden="true"><i /><i /><i /></div>
                  <img src={img.src} alt={img.alt} />
                </div>
                {n > 1 && (
                  <>
                    <button className="nav-arrow left" onClick={() => go(-1)} aria-label="Imagem anterior">‹</button>
                    <button className="nav-arrow right" onClick={() => go(1)} aria-label="Próxima imagem">›</button>
                  </>
                )}
              </div>
              <p className="shot-cap">{img.alt}{n > 1 && <span> · {idx + 1} de {n}</span>}</p>
              {n > 1 && (
                <>
                  <div className="thumbs" role="tablist" aria-label="Imagens do projeto">
                    {p.images.map((im, i) => (
                      <button key={im.src} className={'thumb' + (i === idx ? ' on' : '')} onClick={() => setIdx(i)} aria-label={`Imagem ${i + 1}: ${im.alt}`}>
                        <img src={im.src} alt="" loading="lazy" />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="no-shot">
              <strong>{p.title}</strong>
              <span>Sem imagens públicas deste projeto. Veja a descrição e as tecnologias ao lado.</span>
            </div>
          )}
        </div>

        <div className="modal-info">
          <div className="m-badges">
            <span className="cat-badge static">{p.category}</span>
            <span className="ctx">{p.context} · {p.year}</span>
          </div>
          <h3>{p.title}</h3>
          <p className="tagline">{p.tagline}</p>

          <h4>O problema</h4>
          <p>{p.problem}</p>

          <h4>A solução</h4>
          <p>{p.description}</p>

          <h4>Principais funcionalidades</h4>
          <ul className="ticks">
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          {p.merit.length > 0 && (
            <div className="merit-box">
              <h4>Mérito técnico</h4>
              <ul>
                {p.merit.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          )}

          <h4>Tecnologias e o papel de cada uma</h4>
          <dl className="notes">
            {p.notes.map((s) => (
              <div key={s.tech}>
                <dt>{s.tech}</dt>
                <dd>{s.role}</dd>
              </div>
            ))}
          </dl>

          <div className="modal-links">
            {p.links.map((l) => (
              <a key={l.href} className="btn btn-primary btn-sm" href={l.href} target="_blank" rel="noreferrer">
                {l.label} ↗
              </a>
            ))}
            <span className={'repo ' + p.repo.visibility}>{p.repo.visibility === 'public' ? 'Repositório público' : 'Repositório privado'}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
