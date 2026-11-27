const steps = [
  { t: 'git push', d: 'O código vai para a branch main no GitHub.', tag: 'Git' },
  { t: 'GitHub Actions', d: 'O workflow dispara e se conecta ao servidor por SSH.', tag: 'CI/CD' },
  { t: 'Chave restrita', d: 'A chave só consegue executar um script de sincronização, sem abrir shell.', tag: 'Segurança' },
  { t: 'VPS com Docker', d: 'O servidor baixa o repositório e atualiza os arquivos do container nginx.', tag: 'Linux · Docker' },
  { t: 'HTTPS no ar', d: 'Nginx Proxy Manager recebe o domínio e renova o certificado Let’s Encrypt.', tag: 'Nginx · TLS' },
]

const facts = [
  'Servidor próprio em Linux, com firewall (UFW) e acesso por chave SSH',
  'Containers com Docker e Docker Compose, redes e volumes',
  'Proxy reverso com Nginx e certificados automáticos',
  'Migrações de banco aplicadas na subida dos containers',
  'Servidor de arquivos Samba com permissões por grupo e VPN',
]

export function Pipeline() {
  return (
    <section className="sec alt" id="deploy">
      <div className="wrap">
        <p className="eyebrow reveal">04 / devops</p>
        <h2 className="reveal">Do código ao ar, sem intermediários</h2>
        <p className="sub reveal">Este é o fluxo que uso no site da minha empresa, markdigital.org. Cada push na main publica a nova versão sozinho.</p>

        <ol className="pipe reveal">
          {steps.map((s, i) => (
            <li key={s.t}>
              <span className="pipe-n">{i + 1}</span>
              <strong>{s.t}</strong>
              <p>{s.d}</p>
              <em>{s.tag}</em>
            </li>
          ))}
        </ol>

        <div className="facts reveal">
          <h3>O que cuido na infraestrutura</h3>
          <ul className="ticks">
            {facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
