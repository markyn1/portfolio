export type SkillGroup = { id: string; title: string; blurb: string; items: { name: string; main?: boolean; key?: string | null }[] }

// Cada tecnologia aparece em pelo menos um projeto ou no currículo.
export const skillGroups: SkillGroup[] = [
  {
    id: 'lang',
    title: 'Linguagens',
    blurb: 'TypeScript no dia a dia, Python para dados e automação.',
    items: [{ name: 'TypeScript', main: true, key: 'typescript' }, { name: 'JavaScript', main: true, key: 'javascript' }, { name: 'Python', main: true, key: 'python' }, { name: 'SQL', main: true, key: null }, { name: 'HTML', key: 'html' }, { name: 'CSS', key: 'css' }, { name: 'Lua', key: 'lua' }, { name: 'Java', key: 'java' }],
  },
  {
    id: 'front',
    title: 'Front-end',
    blurb: 'Interfaces rápidas, responsivas e com boa organização de componentes.',
    items: [{ name: 'Vue 3', main: true, key: 'vue' }, { name: 'Nuxt', main: true, key: 'nuxt' }, { name: 'React', main: true, key: 'react' }, { name: 'Next.js', key: 'next' }, { name: 'Vite', key: 'vite' }, { name: 'Tailwind CSS', main: true, key: 'tailwind' }, { name: 'Pinia', key: null }, { name: 'DaisyUI', key: null }, { name: 'PWA', key: 'pwa' }],
  },
  {
    id: 'back',
    title: 'Back-end',
    blurb: 'APIs REST, autenticação e regras de negócio testáveis.',
    items: [{ name: 'Node.js', main: true, key: 'node' }, { name: 'NestJS', main: true, key: 'nest' }, { name: 'Express', key: 'express' }, { name: 'FastAPI', key: 'fastapi' }, { name: 'Django', key: 'django' }, { name: 'APIs REST', main: true, key: null }, { name: 'Spring Boot', key: 'spring' }, { name: 'Prisma', main: true, key: 'prisma' }, { name: 'Drizzle ORM', key: 'drizzle' }, { name: 'JWT e sessões', key: 'jwt' }, { name: 'Zod', key: 'zod' }],
  },
  {
    id: 'data',
    title: 'Dados e filas',
    blurb: 'Modelagem relacional, importação de planilhas e processamento em segundo plano.',
    items: [{ name: 'PostgreSQL', main: true, key: 'postgres' }, { name: 'MySQL', main: true, key: 'mysql' }, { name: 'MariaDB', main: true, key: 'mariadb' }, { name: 'Redis', key: 'redis' }, { name: 'BullMQ', key: 'bullmq' }, { name: 'pandas', key: 'pandas' }, { name: 'Modelagem de dados', key: null }],
  },
  {
    id: 'devops',
    title: 'DevOps e infraestrutura',
    blurb: 'Servidores próprios, containers e entrega automática.',
    items: [{ name: 'Docker', main: true, key: 'docker' }, { name: 'Docker Compose', main: true, key: 'docker compose' }, { name: 'Linux (Ubuntu)', main: true, key: 'linux' }, { name: 'Nginx', main: true, key: 'nginx' }, { name: 'Nginx Proxy Manager', key: 'proxy manager' }, { name: 'GitHub Actions', main: true, key: 'github actions' }, { name: 'CI/CD', key: 'github actions' }, { name: 'Let\'s Encrypt', key: null }, { name: 'UFW', key: null }, { name: 'Portainer', key: null }, { name: 'PM2', key: null }, { name: 'Samba', key: 'samba' }, { name: 'VPN', key: 'vpn' }],
  },
  {
    id: 'tools',
    title: 'Ferramentas e IA',
    blurb: 'Versionamento, mídia e integrações com modelos de IA.',
    items: [{ name: 'Git', main: true, key: null }, { name: 'GitHub', main: true, key: null }, { name: 'FFmpeg', key: 'ffmpeg' }, { name: 'OpenAI API', key: 'openai' }, { name: 'OCR (RapidOCR)', key: 'rapidocr' }, { name: 'Konva', key: 'konva' }, { name: 'Webhooks', key: 'webhook' }],
  },
]
