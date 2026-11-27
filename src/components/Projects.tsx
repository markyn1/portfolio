import { useMemo, useState } from 'react'
import { categories, projects, type Category, type Project } from '../data/projects'
import { ProjectModal } from './ProjectModal'

type Filter = 'Todos' | 'Destaques' | 'Repositório público' | Category

const filters: Filter[] = ['Todos', 'Destaques', ...categories, 'Repositório público']

function Card({ p, onOpen }: { p: Project; onOpen: () => void }) {
  const cover = p.images[0]
  return (
    <article className="card reveal">
      <button className="card-btn" onClick={onOpen} aria-label={`Abrir detalhes de ${p.title}`}>
        <div className={'card-cover' + (cover ? '' : ' empty')}>
          {cover ? (
            <img src={cover.src} alt={cover.alt} loading="lazy" />
          ) : (
            <div className="cover-fallback" aria-hidden="true">
              <span>{p.mark ?? p.title.split(' ').slice(0, 2).map((w) => w[0]).join('')}</span>
              <small>{p.stack.slice(0, 3).join(' · ')}</small>
            </div>
          )}
          <span className="cat-badge">{p.category}</span>
          {p.images.length > 1 && <span className="count-badge">{p.images.length} prints</span>}
        </div>
        <div className="card-body">
          <h3>{p.title}</h3>
          <p>{p.tagline}</p>
          <ul className="tags">
            {p.stack.slice(0, 5).map((s) => (
              <li key={s}>{s}</li>
            ))}
            {p.stack.length > 5 && <li className="more">+{p.stack.length - 5}</li>}
          </ul>
        </div>
      </button>
      <div className="card-foot">
        <span className={'repo ' + p.repo.visibility}>{p.repo.visibility === 'public' ? 'Repositório público' : 'Repositório privado'}</span>
        <button className="link" onClick={onOpen}>Ver detalhes →</button>
      </div>
    </article>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>('Todos')
  const [open, setOpen] = useState<Project | null>(null)

  const list = useMemo(() => {
    if (filter === 'Todos') return projects
    if (filter === 'Destaques') return projects.filter((p) => p.featured)
    if (filter === 'Repositório público') return projects.filter((p) => p.repo.visibility === 'public')
    return projects.filter((p) => p.category === filter)
  }, [filter])

  return (
    <section className="sec" id="projetos">
      <div className="wrap">
        <p className="eyebrow reveal">03 / projetos</p>
        <h2 className="reveal">Projetos reais, com prints e stack</h2>
        <p className="sub reveal">
          Sistemas que desenvolvi e coloquei para rodar. As telas vêm de ambientes de demonstração, com dados fictícios. Clique num projeto para ver as imagens, os destaques técnicos e os links.
        </p>

        <div className="filters reveal" role="group" aria-label="Filtrar projetos">
          {filters.map((f) => (
            <button key={f} className={'fbtn' + (f === filter ? ' on' : '')} aria-pressed={f === filter} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>

        <div className="grid" key={filter}>
          {list.map((p) => (
            <Card key={p.id} p={p} onOpen={() => setOpen(p)} />
          ))}
        </div>
        {list.length === 0 && <p className="muted">Nenhum projeto neste filtro.</p>}
      </div>
      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
