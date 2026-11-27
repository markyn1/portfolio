export type Category = 'Sistemas web' | 'IA e mídia' | 'Sites' | 'Infra e DevOps' | 'Ferramentas' | 'Jogos'

export type Project = {
  id: string
  title: string
  tagline: string
  description: string
  category: Category
  featured?: boolean
  mark?: string
  stack: string[]
  highlights: string[]
  images: { src: string; alt: string }[]
  links: { label: string; href: string }[]
  repo: { visibility: 'public' | 'private'; href?: string }
}

const MD = 'https://markdigital.org/cases/'
const im = (dir: string, file: string, alt: string) => ({ src: `img/${dir}/${file}.webp`, alt })

export const categories: Category[] = ['Sistemas web', 'IA e mídia', 'Sites', 'Infra e DevOps', 'Ferramentas', 'Jogos']

export const projects: Project[] = [
  {
    id: 'formonline',
    title: 'FormOnline',
    tagline: 'Captação de leads em formato de chat, com CRM multiempresa',
    description:
      'Sistema SaaS em que cada empresa cria formulários em formato de conversa, recebe os contatos num CRM com histórico e acompanha tudo num funil. Foi pensado para quem investe em anúncio e não pode perder lead no WhatsApp.',
    category: 'Sistemas web',
    featured: true,
    stack: ['Nuxt 4', 'Vue 3', 'Prisma', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
    highlights: [
      'Formulário em chat, feito para o celular, com editor sem código',
      'CRM com linha do tempo de notas, ligações, e-mails e tarefas',
      'Kanban de pipeline e automações com gatilhos e ações',
      'Webhooks para Zapier, Make e n8n; importação de leads por CSV',
      'Várias empresas isoladas no mesmo sistema, com cargos e planos',
    ],
    images: [
      im('formonline', 'f-dashboard', 'Painel do FormOnline'),
      im('formonline', 'f-kanban', 'Kanban de pipeline'),
      im('formonline', 'f-chat-mobile-1', 'Formulário em chat no celular'),
      im('formonline', 'f-editor', 'Editor de formulário'),
      im('formonline', 'f-resultados', 'Resultados de um formulário'),
      im('formonline', 'f-lead-timeline', 'Lead com linha do tempo'),
      im('formonline', 'f-automacao', 'Editor visual de automações'),
    ],
    links: [{ label: 'Estudo do projeto', href: MD + 'formonline/' }],
    repo: { visibility: 'private' },
  },
  {
    id: 'erp',
    title: 'ERP white label',
    tagline: 'Gestão comercial completa, com a marca e os módulos de cada cliente',
    description:
      'ERP comercial que reúne catálogo, estoque, clientes, vendas, orçamentos, visitas de campo e relatórios. Cada instalação sai com o nome, as cores e o logo do cliente, e só com os módulos contratados.',
    category: 'Sistemas web',
    featured: true,
    stack: ['Nuxt 4', 'Vue 3', 'Prisma', 'MariaDB', 'PWA', 'Docker'],
    highlights: [
      'Marca própria aplicada em tempo real, sem versão separada do código',
      'Módulos que o cliente liga e desliga, com dependências resolvidas',
      'Estoque com alertas de reposição, custódia e avarias',
      'Vendas com parcelas, funil de orçamentos e motivos de perda',
      'Visitas de campo com GPS e foto, metas por vendedor, permissões por cargo',
    ],
    images: [
      im('erp', 'e-painel', 'Painel do ERP'),
      im('erp', 'e-marca', 'Identidade da empresa'),
      im('erp', 'e-produtos', 'Produtos com margem e giro'),
      im('erp', 'e-estoque', 'Controle de estoque'),
      im('erp', 'e-vendas', 'Vendas e parcelas'),
      im('erp', 'e-orcamentos', 'Funil de orçamentos'),
      im('erp', 'e-visitas', 'Visitas de campo'),
      im('erp', 'e-permissoes', 'Matriz de permissões'),
    ],
    links: [{ label: 'Estudo do projeto', href: MD + 'erp-white-label/' }],
    repo: { visibility: 'private' },
  },
  {
    id: 'propostas',
    title: 'Controle de propostas e comissões',
    tagline: 'Parcelas de comissão com status automático, comprovantes e auditoria',
    description:
      'SaaS multiempresa para equipes comerciais de consórcio acompanharem propostas e comissões parceladas. Uma rotina diária recalcula o status de cada parcela, e toda alteração fica registrada em linguagem simples.',
    category: 'Sistemas web',
    featured: true,
    stack: ['Nuxt 3', 'Vue 3', 'Prisma 7', 'MariaDB', 'Tailwind 4', 'DaisyUI', 'JWT', 'Docker'],
    highlights: [
      'Status de parcela derivado de datas: pago, a vencer, em atraso e sem comprovante',
      'Cadastro de proposta com cliente reconhecido pelo CPF',
      'Registro de auditoria com antes e depois, por empresa',
      'Cargos (representante, gerente, master) e isolamento entre empresas',
      'Login por cookie httpOnly e execução em Docker com migrações automáticas',
    ],
    images: [
      im('propostas', 'f-dashboard', 'Painel de propostas e parcelas'),
      im('propostas', 'f-propostas', 'Lista de propostas com mapa de parcelas'),
      im('propostas', 'f-resumo', 'Resumo de uma proposta'),
      im('propostas', 'f-parcelas', 'Parcelas de comissão'),
      im('propostas', 'f-auditoria', 'Registro de auditoria'),
      im('propostas', 'f-empresa', 'Gestão da empresa'),
    ],
    links: [{ label: 'Estudo do projeto', href: MD + 'controle-de-propostas/' }],
    repo: { visibility: 'private' },
  },
  {
    id: 'contenthub',
    title: 'Content Hub',
    tagline: 'Do vídeo bruto à peça pronta, com legenda por IA e fila de renderização',
    description:
      'Plataforma de automação de conteúdo para redes sociais. A partir de um link ou de um vídeo, aplica um template, renderiza em fila, sugere a legenda com IA no tom da marca e deixa tudo pronto para revisar e agendar.',
    category: 'IA e mídia',
    featured: true,
    stack: ['NestJS', 'Prisma', 'PostgreSQL', 'Redis', 'BullMQ', 'FFmpeg', 'Vue 3', 'Pinia', 'Konva', 'OpenAI'],
    highlights: [
      'Monorepo com API, worker de renderização e front-end',
      'Fila de jobs com BullMQ e renderização de vídeo com FFmpeg',
      'Editor visual de templates em Konva, com campos preenchidos por IA',
      'Revisão em fila, calendário de publicação e analytics por perfil',
      'Observabilidade de custo de IA por conta, modelo e vídeo',
    ],
    images: [
      im('contenthub', 'c-reaproveitar', 'Tela Reaproveitar'),
      im('contenthub', 'c-templates', 'Biblioteca de templates'),
      im('contenthub', 'c-editor', 'Editor de template'),
      im('contenthub', 'c-revisar', 'Modo de revisão'),
      im('contenthub', 'c-calendario', 'Calendário de publicação'),
      im('contenthub', 'c-conteudos', 'Conteúdos gerados'),
      im('contenthub', 'c-observabilidade', 'Custo de IA'),
    ],
    links: [{ label: 'Estudo do projeto', href: MD + 'content-hub/' }],
    repo: { visibility: 'private' },
  },
  {
    id: 'editorpdf',
    title: 'Editor de PDF',
    tagline: 'Clique no texto, edite e salve, mantendo fonte, tamanho e cor',
    description:
      'Ferramenta web local para editar PDFs. Em PDF com texto, troca o trecho preservando o estilo. Em PDF escaneado, usa OCR para tornar cada palavra clicável e permite cobrir uma área e escrever por cima. A prévia usa o mesmo código do Salvar.',
    category: 'Ferramentas',
    featured: true,
    stack: ['Python', 'FastAPI', 'PyMuPDF', 'RapidOCR', 'ONNX Runtime', 'JavaScript'],
    highlights: [
      'Edição de texto com fonte, tamanho e cor do original',
      'OCR em PDF escaneado, com palavra por palavra clicável',
      'Modo cobrir área, com fonte, cor, alinhamento e ajuste fino',
      'Desfazer, atalhos e prévia igual ao arquivo final',
      'Script para gerar executável no Windows',
    ],
    images: [
      im('editorpdf', '1', 'PDF aberto no editor'),
      im('editorpdf', '2', 'Edição de um trecho de texto'),
      im('editorpdf', '3', 'Modo cobrir área, com opções de fonte e ajuste'),
    ],
    links: [],
    repo: { visibility: 'private' },
  },
  {
    id: 'painel',
    title: 'Painel de gestão a partir de planilhas',
    tagline: 'Planilha entra, painel de gestão sai',
    description:
      'Aplicação em Django que importa planilhas do período, aplica as regras de negócio e mostra tudo num painel único, por hub e por executivo, com acesso por empresa e por cargo.',
    category: 'Sistemas web',
    stack: ['Python', 'Django', 'pandas', 'MySQL', 'Bootstrap'],
    highlights: [
      'Importação de planilhas Excel com pandas',
      'Correção de datas em português durante a importação',
      'Identificador único por SHA-256 para evitar registros duplicados',
      'Projeções e comparativos por executivo, com destaque em cores',
      'Cadastro de empresas, funcionários e cargos',
    ],
    images: [
      im('painel', 'p-vendas', 'Vendas por executivo, com projeções'),
      im('painel', 'p-kpis', 'Indicadores do período'),
      im('painel', 'p-upload', 'Importação de planilhas'),
      im('painel', 'login', 'Tela de acesso'),
    ],
    links: [{ label: 'Estudo do projeto', href: MD + 'painel-de-gestao/' }],
    repo: { visibility: 'private' },
  },
  {
    id: 'site-configuravel',
    title: 'Site configurável (white label)',
    tagline: 'Uma base de landing page que veste a marca de cada negócio',
    description:
      'Landing page em React em que marca, cores, textos, serviços e campos do formulário vêm de variáveis de ambiente. A mesma base atende uma clínica, uma barbearia e uma loja, com build por cliente.',
    category: 'Sites',
    stack: ['React 19', 'Vite', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      'Tema, logo, fonte e imagens por cliente, sem tocar no código',
      'Serviços, menu e formulário definidos em JSON na configuração',
      'Seções opcionais ligáveis e desligáveis',
      'Botão flutuante e chamadas para o WhatsApp do cliente',
      'Build por modo (um arquivo de ambiente por marca)',
    ],
    images: [
      im('site', 's-tres-marcas', 'A mesma página com três identidades'),
      im('site', 'clinica', 'Clínica fictícia'),
      im('site', 'barbearia', 'Barbearia fictícia'),
      im('site', 'loja', 'Loja fictícia'),
      im('site', 's-formulario', 'Formulário de agendamento'),
    ],
    links: [{ label: 'Estudo do projeto', href: MD + 'site-configuravel/' }],
    repo: { visibility: 'private' },
  },
  {
    id: 'samba',
    title: 'Servidor de arquivos (Samba)',
    tagline: 'Arquivos da empresa num só lugar, com permissões por pasta',
    description:
      'Implantação de um servidor de arquivos em Linux com Samba: a equipe acessa pelo protocolo SMB como uma pasta de rede comum, com permissões por usuário e grupo, herança para novos arquivos, acesso remoto por VPN e backup centralizado.',
    category: 'Infra e DevOps',
    stack: ['Linux', 'Samba', 'SMB', 'VPN', 'Permissões e grupos'],
    highlights: [
      'Permissões por usuário, grupo e setor, como financeiro e RH',
      'Herança de permissões para novos arquivos e pastas',
      'Diagnóstico de propriedade de arquivos, grupos e máscaras de criação',
      'Acesso remoto por túnel criptografado',
    ],
    images: [
      im('samba', 'v-pasta', 'Servidor aparecendo como pasta de rede'),
      im('samba', 'v-permissoes', 'Permissões por pasta e por equipe'),
      im('samba', 'v-vpn', 'Acesso remoto por túnel criptografado'),
      im('samba', 'v-backup', 'Backup centralizado'),
    ],
    links: [{ label: 'Estudo do projeto', href: MD + 'servidor-de-arquivos/' }],
    repo: { visibility: 'private' },
  },
  {
    id: 'markdigital',
    title: 'markdigital.org: site e entrega contínua',
    tagline: 'Site estático gerado em Python, publicado na minha VPS a cada push',
    description:
      'Site da minha empresa, com landing, estudos de projeto, política de privacidade e SEO. O gerador monta as páginas, e um workflow do GitHub Actions publica na VPS por uma chave SSH restrita a um único comando.',
    category: 'Infra e DevOps',
    featured: true,
    stack: ['Python', 'HTML', 'CSS', 'JavaScript', 'Docker', 'Nginx', 'GitHub Actions', 'Linux'],
    highlights: [
      'Container nginx atrás do Nginx Proxy Manager, com HTTPS do Let’s Encrypt',
      'GitHub Actions publica no push; a chave só executa o script de sincronização',
      'Banner de consentimento de cookies (LGPD), schema.org e Open Graph',
      'Fontes hospedadas no próprio site e imagens em WebP',
    ],
    images: [im('markdigital', 'hero', 'Página inicial do markdigital.org')],
    links: [{ label: 'Ver o site no ar', href: 'https://markdigital.org' }],
    repo: { visibility: 'private' },
  },
  {
    id: 'lacid',
    mark: 'LACID',
    title: 'Site da LACID',
    tagline: 'Site de uma liga acadêmica, com painel para editar tudo sem código',
    description:
      'Site da Liga Acadêmica de Ciência de Dados e IA do IFS, com painel administrativo, três níveis de acesso e API REST. Notícias, membros, carrossel, atividades e eventos são editados no painel.',
    category: 'Sites',
    stack: ['Next.js 15', 'TypeScript', 'Prisma', 'PostgreSQL', 'Auth.js', 'Zod', 'Docker Compose'],
    highlights: [
      'Níveis ADMIN, EDITOR e AUTHOR, com rascunho e publicação',
      'API REST com leitura pública e escrita autenticada',
      'Validação com Zod e login com Auth.js',
      'Upload de imagens e textos do site editáveis',
    ],
    images: [],
    links: [],
    repo: { visibility: 'private' },
  },
  {
    id: 'contentcreator',
    mark: 'CC',
    title: 'Content Creator',
    tagline: 'SaaS para transcrever e estilizar vídeos e imagens com IA',
    description:
      'SaaS na mesma linha do Content Hub: backend em FastAPI, front-end em Next.js e processamento de mídia com FFmpeg e Pillow, usando modelos da OpenAI e do Google Gemini.',
    category: 'IA e mídia',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'MySQL', 'Next.js', 'Tailwind CSS', 'FFmpeg', 'OpenAI', 'Gemini'],
    highlights: [
      'Transcrição e estilização de vídeos e imagens com IA',
      'API em FastAPI com SQLAlchemy sobre MySQL',
      'Front-end em Next.js com Tailwind CSS',
    ],
    images: [],
    links: [{ label: 'Repositório no GitHub', href: 'https://github.com/markyn1/safespawn' }],
    repo: { visibility: 'public', href: 'https://github.com/markyn1/safespawn' },
  },
  {
    id: 'assets-server',
    mark: 'assets/',
    title: 'assets-server',
    tagline: 'Servidor mínimo de arquivos públicos, em Docker',
    description:
      'Servidor HTTP em Express que serve imagens e outros arquivos de uma pasta como URLs públicas. Escuta só em 127.0.0.1 por padrão, usa helmet e foi pensado para uso local ou numa VPS com Docker. Licença MIT.',
    category: 'Ferramentas',
    stack: ['Node.js', 'Express', 'Docker', 'helmet'],
    highlights: ['Qualquer arquivo em assets/ vira uma URL', 'Headers de segurança sem bloquear imagens em outros sites', 'Dockerfile e docker-compose prontos', 'Licença MIT'],
    images: [],
    links: [{ label: 'Repositório no GitHub', href: 'https://github.com/markyn1/assets-server' }],
    repo: { visibility: 'public', href: 'https://github.com/markyn1/assets-server' },
  },
  {
    id: 'fivem',
    mark: 'Lua',
    title: 'Sistemas para FiveM (Lua e NUI)',
    tagline: 'Servidor de jogo com lobby, equipes, partidas e interface em Vue',
    description:
      'Projeto complementar em que desenvolvi sistemas cliente-servidor em Lua e interfaces NUI com Vue 3 e Vite, integrando o front-end com eventos e a lógica do servidor.',
    category: 'Jogos',
    stack: ['Lua', 'Vue 3', 'Vite', 'ox_lib', 'oxmysql', 'MariaDB'],
    highlights: ['Lobby, equipes, eventos e partidas, com gerenciamento de estados', 'Interfaces NUI em Vue 3', 'Persistência em banco com oxmysql'],
    images: [],
    links: [],
    repo: { visibility: 'private' },
  },
]
