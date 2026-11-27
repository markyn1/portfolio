import { useMemo, useState } from 'react'
import { categories, projects, techs, type Category, type Project } from '../data/projects'
import { matchesTech } from '../lib/match'
import { ProjectModal } from './ProjectModal'
import type { TechFilter } from '../App'

type Filter = 'Todos' | 'Destaques' | 'Repositório público' | Category

const filters: Filter[] = ['Todos', 'Destaques', ...categories, 'Repositório público']

function Card({ p, onOpen }: { p: Project; onOpen: () => void }) {
  const cover = p.images[0]
  const t = techs(p)
  return (
    <article className="card reveal">
      <button className="card-btn" onClick={onOpen} aria-label={`Abrir detalhes de ${p.title}`}>
        <div className={'card-cover' + (cover ? '' : ' empty')}>
          {cover ? (
            <img src={cover.src} alt={cover.alt} loading="lazy" />
          ) : (
            <div className="cover-fallback" aria-hidden="true">
              <span>{p.mark ?? p.title.split(' ').slice(0, 2).map((w) => w[0]).join('')}</span>
              <small>{t.slice(0, 3).join(' · ')}</small>
            </div>
          )}
          <span className="cat-badge">{p.category}</span>
          {p.images.length > 1 && <span className="count-badge">{p.images.length} prints</span>}
        </div>
        <div className="card-body">
          <div className="card-meta">
            <span>{p.context}</span>
            <span>{p.year}</span>
          </div>
          <h3>{p.title}</h3>
          <p>{p.tagline}</p>
          <div className="card-sec">
            <h4>Principais funções</h4>
            <ul className="mini-ticks">
              {p.highlights.slice(0, 3).map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          {p.merit.length > 0 && (
            <div className="card-merit">
              <h4>Mérito técnico</h4>
              <ul>
                {p.merit.slice(0, 2).map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          )}
          <ul className="tags">
            {t.slice(0, 5).map((s) => (
              <li key={s}>{s}</li>
            ))}
            {t.length > 5 && <li className="more">+{t.length - 5}</li>}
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

type Props = { tech: TechFilter; onClearTech: () => void; openId: string | null; setOpenId: (id: string | null) => void }

export function Projects({ tech, onClearTech, openId, setOpenId }: Props) {
  const [filter, setFilter] = useState<Filter>('Todos')
  const [q, setQ] = useState('')

  const list = useMemo(() => {
    const term = q.trim().toLowerCase()
    return projects.filter((p) => {
      if (filter === 'Destaques' && !p.featured) return false
      if (filter === 'Repositório público' && p.repo.visibility !== 'public') return false
      if (categories.includes(filter as Category) && p.category !== filter) return false
      if (tech && !matchesTech(p, tech.key)) return false
      if (term) {
        const hay = [p.title, p.tagline, p.description, p.problem, ...techs(p)].join(' ').toLowerCase()
        if (!hay.includes(term)) return false
      }
      return true
    })
  }, [filter, q, tech])

  const open = projects.find((p) => p.id === openId) ?? null

  return (
    <section className="sec" id="projetos">
      <div className="wrap">
        <p className="eyebrow reveal">04 / projetos</p>
        <h2 className="reveal">{projects.length} projetos, com problema, solução e tecnologias</h2>
        <p className="sub reveal">
          Desenvolvi estes projetos de ponta a ponta: modelagem de dados, API, interface e publicação. As telas vêm de ambientes de demonstração, com dados fictícios. Clique num projeto para ver as imagens, o problema que ele resolve e o papel de cada tecnologia.
        </p>

        <div className="toolbar reveal">
          <label className="search">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
            <input type="search" placeholder="Buscar por projeto ou tecnologia (ex.: Docker, NestJS, OCR)" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar projetos" />
          </label>
          {tech && (
            <button className="tech-pill" onClick={onClearTech} title="Remover filtro de tecnologia">
              Tecnologia: <strong>{tech.label}</strong> <span aria-hidden="true">×</span>
            </button>
          )}
        </div>

        <div className="filters reveal" role="group" aria-label="Filtrar projetos por categoria">
          {filters.map((f) => (
            <button key={f} className={'fbtn' + (f === filter ? ' on' : '')} aria-pressed={f === filter} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>

        <p className="count" aria-live="polite">{list.length} de {projects.length} projetos</p>

        <div className="grid" key={filter + (tech?.key ?? '') + q}>
          {list.map((p) => (
            <Card key={p.id} p={p} onOpen={() => setOpenId(p.id)} />
          ))}
        </div>
        {list.length === 0 && <p className="muted empty-msg">Nenhum projeto com esses filtros. Remova um filtro ou mude a busca.</p>}
      </div>
      {open && <ProjectModal project={open} onClose={() => setOpenId(null)} />}
    </section>
  )
}
