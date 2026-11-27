import { useState } from 'react'
import { skillGroups } from '../data/skills'
import { projects } from '../data/projects'

export function Skills() {
  const [active, setActive] = useState(skillGroups[0].id)
  const group = skillGroups.find((g) => g.id === active) ?? skillGroups[0]

  // quantos projetos do portfólio citam cada tecnologia (busca simples pelo nome)
  const usedIn = (name: string) => {
    const key = name.toLowerCase().split(' ')[0]
    return projects.filter((p) => p.stack.some((s) => s.toLowerCase().includes(key))).length
  }

  return (
    <section className="sec alt" id="tecnologias">
      <div className="wrap">
        <p className="eyebrow reveal">02 / tecnologias</p>
        <h2 className="reveal">Ferramentas que uso para entregar</h2>
        <p className="sub reveal">As principais aparecem em destaque. O número mostra em quantos projetos deste portfólio a tecnologia foi usada.</p>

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
              const n = usedIn(i.name)
              return (
                <li key={i.name} className={'chip' + (i.main ? ' main' : '')}>
                  {i.name}
                  {n > 0 && <em title={`Usado em ${n} projeto(s) deste portfólio`}>{n}</em>}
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
