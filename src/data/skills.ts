export type SkillGroup = { id: string; title: string; blurb: string; items: { name: string; main?: boolean }[] }

// Cada tecnologia aparece em pelo menos um projeto ou no currículo.
export const skillGroups: SkillGroup[] = [
  {
    id: 'lang',
    title: 'Linguagens',
    blurb: 'TypeScript no dia a dia, Python para dados e automação.',
    items: [{ name: 'TypeScript', main: true }, { name: 'JavaScript', main: true }, { name: 'Python', main: true }, { name: 'SQL', main: true }, { name: 'HTML' }, { name: 'CSS' }, { name: 'Lua' }],
  },
  {
    id: 'front',
    title: 'Front-end',
    blurb: 'Interfaces rápidas, responsivas e com boa organização de componentes.',
    items: [{ name: 'Vue 3', main: true }, { name: 'Nuxt', main: true }, { name: 'React', main: true }, { name: 'Next.js' }, { name: 'Vite' }, { name: 'Tailwind CSS', main: true }, { name: 'Pinia' }, { name: 'DaisyUI' }, { name: 'PWA' }],
  },
  {
    id: 'back',
    title: 'Back-end',
    blurb: 'APIs REST, autenticação e regras de negócio testáveis.',
    items: [{ name: 'Node.js', main: true }, { name: 'NestJS', main: true }, { name: 'Express' }, { name: 'FastAPI' }, { name: 'Django' }, { name: 'APIs REST', main: true }, { name: 'Prisma', main: true }, { name: 'JWT e sessões' }, { name: 'Zod' }],
  },
  {
    id: 'data',
    title: 'Dados e filas',
    blurb: 'Modelagem relacional, importação de planilhas e processamento em segundo plano.',
    items: [{ name: 'PostgreSQL', main: true }, { name: 'MySQL', main: true }, { name: 'MariaDB', main: true }, { name: 'Redis' }, { name: 'BullMQ' }, { name: 'pandas' }, { name: 'Modelagem de dados' }],
  },
  {
    id: 'devops',
    title: 'DevOps e infraestrutura',
    blurb: 'Servidores próprios, containers e entrega automática.',
    items: [{ name: 'Docker', main: true }, { name: 'Docker Compose', main: true }, { name: 'Linux (Ubuntu)', main: true }, { name: 'Nginx', main: true }, { name: 'Nginx Proxy Manager' }, { name: 'GitHub Actions', main: true }, { name: 'CI/CD' }, { name: "Let's Encrypt" }, { name: 'UFW' }, { name: 'Portainer' }, { name: 'PM2' }, { name: 'Samba' }, { name: 'VPN' }],
  },
  {
    id: 'tools',
    title: 'Ferramentas e IA',
    blurb: 'Versionamento, mídia e integrações com modelos de IA.',
    items: [{ name: 'Git', main: true }, { name: 'GitHub', main: true }, { name: 'FFmpeg' }, { name: 'OpenAI API' }, { name: 'OCR (RapidOCR)' }, { name: 'Konva' }, { name: 'Webhooks' }],
  },
]
