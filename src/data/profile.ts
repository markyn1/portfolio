// Dados pessoais exibidos no site. Campos opcionais vazios ficam ocultos.
export const profile = {
  name: 'Marcos Henrique Garcia Pereira',
  shortName: 'Marcos Henrique',
  role: 'Desenvolvedor Full Stack',
  years: 5,
  intro:
    'Construo aplicações web completas: interface, API, banco de dados e a infraestrutura onde tudo roda. Do protótipo ao deploy.',
  about: [
    'Sou desenvolvedor full stack há 5 anos. Trabalho com TypeScript e Python, do front-end em Vue/Nuxt e React ao back-end em Node.js, NestJS e Django, sempre com banco de dados bem modelado por trás.',
    'Gosto de produtos que resolvem um problema real: CRM, ERP, painéis de gestão, automação de conteúdo com IA, ferramentas internas. Também cuido do que acontece depois do código: Docker, Nginx, Linux, CI/CD e servidores próprios.',
    'Estudo Sistemas de Informação no Instituto Federal de Sergipe (IFS) e uso os projetos como laboratório: cada um tem um desafio técnico diferente, de multiempresa e auditoria a filas de renderização e OCR.',
  ],
  links: {
    github: 'https://github.com/markyn1',
    company: 'https://markdigital.org',
    linkedin: '', // preencher, ex.: https://www.linkedin.com/in/seu-perfil
    email: '', // preencher, ex.: voce@dominio.com
  },
  education: [
    { title: 'Bacharelado em Sistemas de Informação', place: 'Instituto Federal de Sergipe (IFS)', note: 'Desenvolvimento web, algoritmos, bancos de dados, redes e engenharia de software.' },
    { title: 'Técnico em Instalação e Manutenção de Computadores', place: 'Microlins', note: 'Base de hardware, sistemas operacionais e redes.' },
  ],
}
