import { useState } from 'react'
import { skillGroups } from '../data/skills'
import { projects } from '../data/projects'
import { matchesTech } from '../lib/match'
import type { TechFilter } from '../App'

export function Skills({ onPick }: { onPick: (f: TechFilter) => void }) {
  const [active, setActive] = useState(skillGroups[0].id)
  const group = skillGroups.find((g) => g.id === active) ?? skillGroups[0]
  const countOf = (key?: string | null) => (key ? projects.filter((p) => matchesTech(p, key)).length : 0)

  return (
    <section className="sec" id="tecnologias">
      <div className="wrap">
        <p className="eyebrow reveal">03 / tecnologias</p>
        <h2 className="reveal">Ferramentas que uso para entregar</h2>
        <p className="sub reveal">
          As principais aparecem em destaque. O número indica em quantos projetos a tecnologia foi usada. <strong>Clique numa tecnologia</strong> para ver só os projetos que a usam.
        </p>

        <div className="tabs reveal" role="tablist" aria-label="Grupos de tecnologias">
          {skillGroups.map((g) => (
            <button key={g.id} role="tab" aria-selected={g.id === active} className={'tab' + (g.id === active ? ' on' : '')} onClick={() => setActive(g.id)}>
              {g.title}
            </button>
          ))}
        </div>

        <div className="skill-panel reveal in" key={group.id}>
          <p className="muted">{group.blurb}</p>
          <ul className="chips">
            {group.items.map((i) => {
              const n = countOf(i.key)
              const cls = 'chip' + (i.main ? ' main' : '')
              return (
                <li key={i.name}>
                  {n > 0 ? (
                    <button className={cls + ' clickable'} onClick={() => onPick({ key: i.key as string, label: i.name })} title={`Ver ${n} projeto(s) com ${i.name}`}>
                      {i.name}
                      <em>{n}</em>
                    </button>
                  ) : (
                    <span className={cls}>{i.name}</span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>

        <div className="all-grid reveal">
          {skillGroups.map((g) => (
            <div key={g.id} className="mini">
              <h3>{g.title}</h3>
              <p>{g.items.filter((i) => i.main).map((i) => i.name).join(' · ')}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
