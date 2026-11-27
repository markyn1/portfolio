import { capabilities } from '../data/capabilities'
import { projects } from '../data/projects'

export function Capabilities({ onOpen }: { onOpen: (id: string) => void }) {
  const byId = new Map(projects.map((p) => [p.id, p]))
  return (
    <section className="sec alt" id="capacidades">
      <div className="wrap">
        <p className="eyebrow reveal">02 / o que eu entrego</p>
        <h2 className="reveal">Habilidades comprovadas por projetos</h2>
        <p className="sub reveal">Cada capacidade abaixo tem projetos reais como prova. Clique no nome de um projeto para ver prints, problema, solução e tecnologias.</p>
        <div className="cap-grid">
          {capabilities.map((c) => (
            <article key={c.id} className="cap reveal">
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <div className="cap-proj">
                <span>Provas</span>
                <ul>
                  {c.projects.map((id) => {
                    const p = byId.get(id)
                    if (!p) return null
                    return (
                      <li key={id}>
                        <button onClick={() => onOpen(id)}>{p.title.replace(/ \(.*\)$/, '')}</button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
