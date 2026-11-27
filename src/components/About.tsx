import { profile } from '../data/profile'

const pillars = [
  { t: 'Sistemas multiempresa', d: 'Isolamento de dados, cargos, planos e auditoria por empresa.' },
  { t: 'Automação e IA', d: 'Filas de renderização, OCR, geração de legenda e integrações por webhook.' },
  { t: 'Infra própria', d: 'VPS com Docker, Nginx, HTTPS e entrega contínua configurados por mim.' },
]

export function About() {
  return (
    <section className="sec" id="sobre">
      <div className="wrap">
        <p className="eyebrow reveal">01 / sobre</p>
        <h2 className="reveal">Do banco de dados ao deploy</h2>
        <div className="about-grid">
          <div className="about-text reveal">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="pillars">
              {pillars.map((p) => (
                <div key={p.t} className="pillar">
                  <strong>{p.t}</strong>
                  <span>{p.d}</span>
                </div>
              ))}
            </div>
          </div>
          <aside className="edu reveal" aria-label="Formação">
            <h3>Formação</h3>
            <ul>
              {profile.education.map((e) => (
                <li key={e.title}>
                  <strong>{e.title}</strong>
                  <span className="muted">{e.place}</span>
                  <p>{e.note}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
