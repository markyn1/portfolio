import { projects } from '../data/projects'

const years = ['2023', '2024', '2025', '2026']

const summary: Record<string, string> = {
  '2023': 'Primeiros projetos com back-end: login, PHP e Node.js.',
  '2024': 'Express e Sequelize, migrações e sites estáticos para clientes.',
  '2025': 'Vue 3 e Next.js, Django com importação de planilhas e Docker.',
  '2026': 'Sistemas multiempresa com Nuxt, NestJS e Prisma, IA, CI/CD e infraestrutura própria.',
}

export function Timeline({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <section className="sec" id="trajetoria">
      <div className="wrap">
        <p className="eyebrow reveal">05 / trajetória</p>
        <h2 className="reveal">Como a stack evoluiu</h2>
        <p className="sub reveal">Linha do tempo montada a partir do meu GitHub: de projetos simples em PHP e Node a sistemas multiempresa com filas, IA e pipelines.</p>
        <ol className="tl">
          {years.map((y) => {
            const list = projects.filter((p) => p.year.includes(y))
            return (
              <li key={y} className="tl-item reveal">
                <div className="tl-year">{y}</div>
                <div className="tl-body">
                  <p>{summary[y]}</p>
                  <ul className="tl-list">
                    {list.map((p) => (
                      <li key={p.id}>
                        <button onClick={() => onOpen(p.id)}>{p.title.replace(/ \(.*\)$/, '')}</button>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
