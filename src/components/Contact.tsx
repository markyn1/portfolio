import { profile } from '../data/profile'

export function Contact() {
  const { github, company, linkedin, email } = profile.links
  const items = [
    { label: 'GitHub', value: github.replace('https://', ''), href: github },
    { label: 'Minha empresa', value: company.replace('https://', ''), href: company },
    linkedin ? { label: 'LinkedIn', value: 'Perfil no LinkedIn', href: linkedin } : null,
    email ? { label: 'E-mail', value: email, href: `mailto:${email}` } : null,
  ].filter(Boolean) as { label: string; value: string; href: string }[]

  return (
    <section className="sec contact" id="contato">
      <div className="wrap">
        <p className="eyebrow reveal">07 / contato</p>
        <h2 className="reveal">Vamos conversar?</h2>
        <p className="sub reveal">Procurando um desenvolvedor full stack para o seu time ou um sistema sob medida? Veja meu código no GitHub ou fale comigo.</p>
        <div className="contact-grid reveal">
          {items.map((i) => (
            <a key={i.label} className="contact-card" href={i.href} target="_blank" rel="noreferrer">
              <span>{i.label}</span>
              <strong>{i.value}</strong>
              <em aria-hidden="true">↗</em>
            </a>
          ))}
        </div>
        <footer className="foot">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Feito com React e Vite · publicado na minha VPS com deploy automático</span>
        </footer>
      </div>
    </section>
  )
}
