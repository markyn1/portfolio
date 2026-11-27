import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { skillGroups } from '../data/skills'

export function Hero() {
  const techs = new Set(skillGroups.flatMap((g) => g.items.map((i) => i.name))).size
  const stats = [
    { n: `${profile.years}+`, l: 'anos de experiência' },
    { n: String(projects.length), l: 'projetos neste portfólio' },
    { n: String(techs), l: 'tecnologias usadas' },
  ]

  return (
    <section className="hero" id="topo">
      <div className="wrap hero-in">
        <div className="hero-text">
          <p className="eyebrow reveal">Olá, eu sou</p>
          <h1 className="reveal">
            {profile.shortName}
            <span className="grad">, {profile.role.toLowerCase()}.</span>
          </h1>
          <p className="lead reveal">{profile.intro}</p>
          <div className="cta-row reveal">
            <a className="btn btn-primary" href="#projetos">Ver projetos</a>
            <a className="btn btn-ghost" href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn btn-ghost" href="#contato">Contato</a>
          </div>
          <div className="stats reveal">
            {stats.map((s) => (
              <div key={s.l} className="stat">
                <strong>{s.n}</strong>
                <span>{s.l}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-card reveal" aria-hidden="true">
          <div className="code-bar"><i /><i /><i /><span>marcos.ts</span></div>
          <pre className="code">
            <span className="k">const</span> <span className="v">marcos</span> = {'{'}
            {'\n  '}<span className="p">cargo</span>: <span className="s">'Full Stack'</span>,
            {'\n  '}<span className="p">experiencia</span>: <span className="s">'{profile.years} anos'</span>,
            {'\n  '}<span className="p">linguagens</span>: [<span className="s">'TypeScript'</span>, <span className="s">'JavaScript'</span>, <span className="s">'Python'</span>, <span className="s">'Java'</span>, <span className="s">'Lua'</span>, <span className="s">'SQL'</span>],
            {'\n  '}<span className="p">front</span>: [<span className="s">'Vue'</span>, <span className="s">'Nuxt'</span>, <span className="s">'Next.js'</span>, <span className="s">'React'</span>, <span className="s">'Tailwind'</span>],
            {'\n  '}<span className="p">back</span>: [<span className="s">'NestJS'</span>, <span className="s">'Express'</span>, <span className="s">'Django'</span>, <span className="s">'FastAPI'</span>, <span className="s">'Prisma'</span>],
            {'\n  '}<span className="p">dados</span>: [<span className="s">'PostgreSQL'</span>, <span className="s">'MariaDB'</span>, <span className="s">'MySQL'</span>, <span className="s">'Redis'</span>],
            {'\n  '}<span className="p">infra</span>: [<span className="s">'Docker'</span>, <span className="s">'Nginx'</span>, <span className="s">'Linux'</span>, <span className="s">'CI/CD'</span>, <span className="s">'Samba'</span>],
            {'\n  '}<span className="p">ia</span>: [<span className="s">'MCP'</span>, <span className="s">'RAG'</span>, <span className="s">'LangChain'</span>, <span className="s">'Conectores'</span>, <span className="s">'Webhooks'</span>, <span className="s">'APIs de IA'</span>],
            {'\n  '}<span className="p">foco</span>: <span className="s">'do banco ao deploy'</span>,
            {'\n'}{'}'}
          </pre>
          <div className="code-foot"><span className="dot" /> código aberto em github.com/markyn1</div>
        </div>
      </div>
    </section>
  )
}
