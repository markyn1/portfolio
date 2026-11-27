export type Category =
  | 'Sistemas web'
  | 'IA e mídia'
  | 'Dados e analytics'
  | 'Sites'
  | 'Infra e DevOps'
  | 'Ferramentas'
  | 'Acadêmico e estudos'
  | 'Jogos'

export type StackNote = { tech: string; role: string }

export type Project = {
  id: string
  title: string
  tagline: string
  problem: string
  description: string
  category: Category
  context: string
  year: string
  featured?: boolean
  mark?: string
  tags?: string[]
  notes: StackNote[]
  highlights: string[]
  images: { src: string; alt: string }[]
  links: { label: string; href: string }[]
  repo: { visibility: 'public' | 'private'; href?: string }
}

export const techs = (p: Project) => p.notes.map((n) => n.tech)

const MD = 'https://markdigital.org/cases/'
const im = (dir: string, file: string, alt: string) => ({ src: `img/${dir}/${file}.webp`, alt })

export const categories: Category[] = ['Sistemas web', 'IA e mídia', 'Dados e analytics', 'Sites', 'Infra e DevOps', 'Ferramentas', 'Acadêmico e estudos', 'Jogos']

export const projects: Project[] = [
  /* ---------- Sistemas web ---------- */
  {
    id: 'formonline',
    tags: ['typescript', 'javascript'],
    title: 'FormOnline',
    tagline: 'Captação de leads em formato de chat, com CRM multiempresa',
    problem: 'Quem investe em anúncio recebe contatos soltos em mensagens e planilhas. Sem registro e sem acompanhamento, o lead esfria e a venda se perde.',
    description:
      'SaaS em que cada empresa cria formulários em formato de conversa, recebe os contatos num CRM com histórico e acompanha tudo num funil e num kanban. Eu desenhei o modelo de dados, a API, a interface e a publicação.',
    category: 'Sistemas web',
    context: 'Produto próprio',
    year: '2026',
    featured: true,
    notes: [
      { tech: 'Nuxt 4', role: 'Aplicação full stack: páginas com SSR e as rotas de API no mesmo projeto.' },
      { tech: 'Vue 3', role: 'Interface reativa do editor de formulário, do kanban e da linha do tempo do lead.' },
      { tech: 'Prisma', role: 'Modelagem multiempresa, relacionamentos e migrações versionadas.' },
      { tech: 'PostgreSQL', role: 'Banco relacional com isolamento dos dados de cada empresa.' },
      { tech: 'Tailwind CSS', role: 'Interface responsiva, com o formulário público pensado para celular.' },
      { tech: 'Webhooks', role: 'Integração com Zapier, Make, n8n e WhatsApp, com registro das entregas.' },
      { tech: 'Docker', role: 'Empacotamento e publicação na VPS.' },
    ],
    highlights: [
      'Formulário em chat, feito para o celular, com editor sem código',
      'CRM com linha do tempo de notas, ligações, e-mails e tarefas',
      'Kanban de pipeline e automações com gatilhos e ações',
      'Contatos sem duplicidade e importação de leads por CSV',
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
    links: [{ label: 'Estudo completo do projeto', href: MD + 'formonline/' }],
    repo: { visibility: 'private' },
  },
  {
    id: 'erp',
    tags: ['typescript', 'javascript'],
    title: 'ERP white label',
    tagline: 'Gestão comercial completa, com a marca e os módulos de cada cliente',
    problem: 'Controlar produto, estoque, vendas e cobrança em planilhas gera retrabalho, estoque em que ninguém confia e parcelas esquecidas. Sistemas de prateleira trazem módulos que o cliente não usa.',
    description:
      'ERP que reúne catálogo, estoque, clientes, vendas, orçamentos, visitas de campo e relatórios. Cada instalação sai com o nome, as cores e o logo do cliente e só com os módulos contratados.',
    category: 'Sistemas web',
    context: 'Sob medida, white label',
    year: '2026',
    featured: true,
    notes: [
      { tech: 'Nuxt 4', role: 'Front-end e API num só projeto, com instalação própria por cliente.' },
      { tech: 'Vue 3', role: 'Telas de painel, tabelas filtráveis e formulários de venda.' },
      { tech: 'Prisma', role: 'Modelo de produtos, estoque, vendas e parcelas, com migrações.' },
      { tech: 'MariaDB', role: 'Um banco por cliente.' },
      { tech: 'PWA', role: 'Instalação no celular, usada pela equipe de rua.' },
      { tech: 'Docker', role: 'Padroniza a instalação de cada cliente.' },
    ],
    highlights: [
      'Marca própria aplicada em tempo real, sem versão separada do código',
      'Módulos que o cliente liga e desliga, com dependências resolvidas',
      'Estoque com alertas de reposição, custódia e avarias',
      'Vendas com parcelas, funil de orçamentos e motivos de perda',
      'Visitas com GPS e foto, metas por vendedor e permissões por cargo',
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
    links: [{ label: 'Estudo completo do projeto', href: MD + 'erp-white-label/' }],
    repo: { visibility: 'private' },
  },
  {
    id: 'propostas',
    tags: ['typescript', 'javascript'],
    title: 'Controle de propostas e comissões',
    tagline: 'Parcelas de comissão com status automático, comprovantes e auditoria',
    problem: 'Equipes de consórcio acompanham comissões parceladas em planilhas. Parcela vencida passa batida, pagamento fica sem comprovante e ninguém sabe quem alterou o quê.',
    description:
      'SaaS multiempresa para acompanhar propostas e comissões parceladas. Uma rotina diária recalcula o status de cada parcela, e toda alteração fica registrada em linguagem simples.',
    category: 'Sistemas web',
    context: 'Demo de portfólio',
    year: '2026',
    featured: true,
    notes: [
      { tech: 'Nuxt 3', role: 'Front-end com SSR e rotas de API (Nitro) no mesmo projeto.' },
      { tech: 'Prisma 7', role: 'Schema com enums de status, parcelas e auditoria; adapter para MariaDB.' },
      { tech: 'MariaDB', role: 'Persistência das propostas, parcelas e do histórico.' },
      { tech: 'JWT', role: 'Sessão em cookie httpOnly, com senhas protegidas por bcrypt.' },
      { tech: 'Tailwind 4', role: 'Interface com DaisyUI, responsiva e com tema escuro.' },
      { tech: 'Tarefa agendada', role: 'Job diário que recalcula a situação de parcelas e contratos.' },
      { tech: 'Vitest', role: 'Testes das regras de status e da auditoria.' },
      { tech: 'Docker', role: 'Build em estágios e migrações aplicadas na subida.' },
    ],
    highlights: [
      'Status de parcela derivado de datas: pago, a vencer, em atraso e sem comprovante',
      'Cadastro de proposta com cliente reconhecido pelo CPF',
      'Registro de auditoria com antes e depois, por empresa',
      'Cargos (representante, gerente, master) e isolamento entre empresas',
    ],
    images: [
      im('propostas', 'f-dashboard', 'Painel de propostas e parcelas'),
      im('propostas', 'f-propostas', 'Lista de propostas com mapa de parcelas'),
      im('propostas', 'f-resumo', 'Resumo de uma proposta'),
      im('propostas', 'f-parcelas', 'Parcelas de comissão'),
      im('propostas', 'f-auditoria', 'Registro de auditoria'),
      im('propostas', 'f-empresa', 'Gestão da empresa'),
    ],
    links: [{ label: 'Estudo completo do projeto', href: MD + 'controle-de-propostas/' }],
    repo: { visibility: 'private' },
  },
  {
    id: 'lacid',
    tags: ['javascript'],
    title: 'Site da LACID',
    tagline: 'Site de uma liga acadêmica, com painel para editar tudo sem código',
    problem: 'Para atualizar notícias, membros e eventos da liga era preciso mexer no código. A equipe precisava de autonomia, com controle de quem pode publicar.',
    description:
      'Site da Liga Acadêmica de Ciência de Dados e IA do IFS, com painel administrativo, três níveis de acesso e API REST. Notícias, membros, carrossel, atividades e eventos são editados no painel.',
    category: 'Sistemas web',
    context: 'Voluntário, IFS',
    year: '2026',
    mark: 'LACID',
    notes: [
      { tech: 'Next.js 15', role: 'App Router, páginas públicas e painel administrativo.' },
      { tech: 'TypeScript', role: 'Tipagem de ponta a ponta, da API à interface.' },
      { tech: 'Prisma', role: 'Modelo de notícias, membros, atividades e usuários.' },
      { tech: 'PostgreSQL', role: 'Banco do site e do painel.' },
      { tech: 'Auth.js', role: 'Login por e-mail e senha, com níveis ADMIN, EDITOR e AUTHOR.' },
      { tech: 'Zod', role: 'Validação das entradas da API, com erros claros.' },
      { tech: 'Docker Compose', role: 'Sobe o Postgres local com um comando.' },
    ],
    highlights: [
      'Rascunho e publicação: o autor edita só os próprios rascunhos, o editor publica',
      'API REST com leitura pública e escrita autenticada',
      'Upload de imagens e textos do site editáveis',
      'Seed que importa membros, notícias e carrossel',
    ],
    images: [
      im('lacid', 'home', 'Página inicial pública do site'),
      im('lacid', 'noticia', 'Notícia com anexos para download'),
      im('lacid', 'painel-login', 'Entrada do painel administrativo'),
    ],
    links: [],
    repo: { visibility: 'private' },
  },

  /* ---------- IA e mídia ---------- */
  {
    id: 'contenthub',
    tags: ['typescript', 'javascript'],
    title: 'Content Hub',
    tagline: 'Do vídeo bruto à peça pronta, com legenda por IA e fila de renderização',
    problem: 'Transformar um vídeo em post, legenda e agenda dá mais trabalho do que gravar. A legenda sai sem o tom da marca, e ninguém sabe quanto a IA custou.',
    description:
      'Plataforma de automação de conteúdo para redes sociais. A partir de um link ou de um vídeo, aplica um template, renderiza em fila, sugere a legenda com IA e deixa tudo pronto para revisar e agendar.',
    category: 'IA e mídia',
    context: 'Produto próprio',
    year: '2026',
    featured: true,
    notes: [
      { tech: 'NestJS', role: 'API modular, com autenticação, empresas, perfis e papéis.' },
      { tech: 'Prisma', role: 'Modelo de conteúdos, templates, equipes e jobs; migrações.' },
      { tech: 'PostgreSQL', role: 'Banco principal do sistema.' },
      { tech: 'Redis e BullMQ', role: 'Fila de jobs de importação e renderização, com worker separado.' },
      { tech: 'FFmpeg', role: 'Renderização do vídeo final a partir do template.' },
      { tech: 'Vue 3', role: 'Front-end com Pinia, revisão em fila e calendário.' },
      { tech: 'Konva', role: 'Editor visual dos templates, com camadas de texto, forma e vídeo.' },
      { tech: 'OpenAI', role: 'Legenda sugerida e transcrição, com o custo registrado.' },
    ],
    highlights: [
      'Monorepo com API, worker de renderização e front-end',
      'Editor visual de templates, com campos preenchidos por IA',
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
    links: [{ label: 'Estudo completo do projeto', href: MD + 'content-hub/' }],
    repo: { visibility: 'private' },
  },
  {
    id: 'contentcreator',
    tags: ['python', 'typescript'],
    title: 'Content Creator',
    tagline: 'SaaS para transcrever e estilizar vídeos e imagens com IA',
    problem: 'Editar e legendar vídeos e imagens à mão não escala para quem publica todo dia.',
    description:
      'SaaS na mesma linha do Content Hub: backend em FastAPI, front-end em Next.js e processamento de mídia com FFmpeg e Pillow, usando modelos da OpenAI e do Google Gemini.',
    category: 'IA e mídia',
    context: 'Projeto autoral',
    year: '2026',
    mark: 'CC',
    notes: [
      { tech: 'FastAPI', role: 'API em Python para os fluxos de mídia.' },
      { tech: 'SQLAlchemy', role: 'ORM sobre MySQL.' },
      { tech: 'Next.js', role: 'Front-end do SaaS.' },
      { tech: 'FFmpeg', role: 'Processamento de vídeo e áudio.' },
      { tech: 'Pillow', role: 'Estilização de imagens.' },
      { tech: 'OpenAI e Gemini', role: 'Transcrição e geração com IA.' },
    ],
    highlights: ['Transcrição e estilização de vídeos e imagens com IA', 'API em FastAPI com SQLAlchemy sobre MySQL', 'Front-end em Next.js com Tailwind CSS'],
    images: [
      im('contentcreator', 'arquitetura', 'Arquitetura: Next.js, FastAPI, FFmpeg e IA'),
    ],
    links: [{ label: 'Repositório no GitHub', href: 'https://github.com/markyn1/safespawn' }],
    repo: { visibility: 'public', href: 'https://github.com/markyn1/safespawn' },
  },

  /* ---------- Dados e analytics ---------- */
  {
    id: 'dashboard-analitico',
    tags: ['typescript'],
    title: 'Dashboard analítico de safra, com controle de acesso',
    tagline: 'Motor de cálculo de regras comerciais e painel por papel de usuário',
    problem: 'Os relatórios de desempenho chegavam em planilhas diferentes, e as regras de safra, alerta, financeiro e produtividade viviam na cabeça de quem as aplicava.',
    description:
      'Dashboard que lê relatórios de planilha e aplica as regras de negócio num motor de cálculo em JavaScript puro, testado contra dados reais. A segunda geração virou uma aplicação com login, papéis e permissões por tela, e entrega automática por pipeline.',
    category: 'Dados e analytics',
    context: 'Para cliente',
    year: '2026',
    featured: true,
    mark: 'XA',
    notes: [
      { tech: 'JavaScript', role: 'Motor de cálculo isolado, sem dependências, reutilizável no navegador e no servidor.' },
      { tech: 'React 19', role: 'Biblioteca de interface do painel.' },
      { tech: 'TanStack Start', role: 'Framework full stack com roteamento por arquivos e SSR.' },
      { tech: 'Drizzle ORM', role: 'Schema e migrações SQL de usuários, hubs, papéis e permissões.' },
      { tech: 'PostgreSQL', role: 'Banco com RBAC: papéis diretor, analista, supervisor e consultor.' },
      { tech: 'TanStack Query', role: 'Cache e sincronização de dados no front-end.' },
      { tech: 'Tailwind 4', role: 'Interface do painel.' },
      { tech: 'Bun', role: 'Runtime e gerenciador de pacotes.' },
      { tech: 'GitHub Actions', role: 'CI com lint, tipos e build; CD com imagem no GHCR e deploy por SSH.' },
      { tech: 'Docker', role: 'Imagem de produção, compose e health check.' },
    ],
    highlights: [
      'Regras de safra, alertas, financeiro, folha e produtividade num motor testado',
      'Permissões por tela, atribuídas por papel e por usuário',
      'Pipeline com migrações aplicadas, health check e volta automática se a versão nova falhar',
      'Documentação de regras de negócio para outro desenvolvedor continuar o trabalho',
    ],
    images: [
      im('dashboard-analitico', 'fluxo', 'Fluxo dos dados: planilhas, motor de cálculo e painéis por papel'),
    ],
    links: [],
    repo: { visibility: 'private' },
  },
  {
    id: 'painel',
    tags: ['python', 'javascript'],
    title: 'Painel de gestão a partir de planilhas',
    tagline: 'Planilha entra, painel de gestão sai',
    problem: 'A informação do negócio vive espalhada em planilhas: difícil de consolidar, fácil de errar e lenta para virar decisão.',
    description:
      'Aplicação em Django que importa planilhas do período, aplica as regras do negócio e mostra tudo num painel único, por hub e por executivo, com acesso por empresa e por cargo.',
    category: 'Dados e analytics',
    context: 'Para cliente',
    year: '2025',
    notes: [
      { tech: 'Django', role: 'ORM, autenticação, templates e painel administrativo.' },
      { tech: 'pandas', role: 'Leitura e tratamento das planilhas Excel.' },
      { tech: 'MySQL', role: 'Vendas, executivos, compradores, polos e importações.' },
      { tech: 'SHA-256', role: 'Identificador único por venda, evitando duplicidade na reimportação.' },
      { tech: 'Bootstrap', role: 'Telas de importação e cadastro.' },
    ],
    highlights: [
      'Correção de datas em português durante a importação',
      'Projeções e comparativos por executivo, com destaque em cores',
      'Cadastro de empresas, funcionários e cargos',
      'Exclusão de uma importação feita por engano',
    ],
    images: [
      im('painel', 'p-vendas', 'Vendas por executivo, com projeções'),
      im('painel', 'p-kpis', 'Indicadores do período'),
      im('painel', 'p-upload', 'Importação de planilhas'),
      im('painel', 'login', 'Tela de acesso'),
    ],
    links: [{ label: 'Estudo completo do projeto', href: MD + 'painel-de-gestao/' }],
    repo: { visibility: 'private' },
  },

  /* ---------- Sites ---------- */
  {
    id: 'site-configuravel',
    tags: ['javascript', 'css', 'html'],
    title: 'Site configurável (white label)',
    tagline: 'Uma base de landing page que veste a marca de cada negócio',
    problem: 'Montar um site do zero demora, custa caro e atrasa a campanha. Cada site novo repete trabalho que já foi feito.',
    description:
      'Landing page em React em que marca, cores, textos, serviços e campos do formulário vêm de variáveis de ambiente. A mesma base atende uma clínica, uma barbearia e uma loja, com build por cliente.',
    category: 'Sites',
    context: 'Sob medida, white label',
    year: '2026',
    notes: [
      { tech: 'React 19', role: 'Componentes das seções, todas lendo a configuração.' },
      { tech: 'Vite', role: 'Build por modo: um arquivo de ambiente por marca.' },
      { tech: 'TypeScript', role: 'Tipagem da configuração e dos conteúdos.' },
      { tech: 'Tailwind CSS', role: 'Tema por variáveis de cor, sem tocar nos componentes.' },
    ],
    highlights: [
      'Tema, logo, fonte e imagens por cliente, sem tocar no código',
      'Serviços, menu e formulário definidos em JSON na configuração',
      'Seções opcionais ligáveis e desligáveis',
      'Botão flutuante e chamadas para o WhatsApp do cliente',
    ],
    images: [
      im('site', 's-tres-marcas', 'A mesma página com três identidades'),
      im('site', 'clinica', 'Clínica fictícia'),
      im('site', 'barbearia', 'Barbearia fictícia'),
      im('site', 'loja', 'Loja fictícia'),
      im('site', 's-formulario', 'Formulário de agendamento'),
    ],
    links: [{ label: 'Estudo completo do projeto', href: MD + 'site-configuravel/' }],
    repo: { visibility: 'private' },
  },
  {
    id: 'sites-empresa',
    tags: ['html', 'css', 'javascript', 'vue'],
    title: 'Sites da Mark Digital, em quatro gerações',
    tagline: 'Do HTML com SCSS ao gerador estático em Python',
    problem: 'A empresa precisava de um site que carregasse rápido, aparecesse no Google e fosse simples de manter.',
    description:
      'A evolução do site da empresa mostra a mudança de ferramentas: um site HTML com SCSS (2024), uma versão em Vue 3 com Vite (2025), uma em Next.js com Docker (2025) e a atual, um gerador estático em Python publicado por GitHub Actions.',
    category: 'Sites',
    context: 'Projeto da minha empresa',
    year: '2024 a 2026',
    mark: 'MD',
    notes: [
      { tech: 'HTML e SCSS', role: 'Primeira versão, sem framework.' },
      { tech: 'Vue 3 e Vite', role: 'Segunda versão, com Tailwind.' },
      { tech: 'Next.js', role: 'Terceira versão, com Docker.' },
      { tech: 'Python', role: 'Gerador das páginas estáticas atuais, com SEO e schema.org.' },
    ],
    highlights: ['Cada geração reduziu peso e complexidade', 'Publicação automática a cada push na versão atual', 'Fontes e imagens hospedadas no próprio site'],
    images: [
      im('sites-empresa', 'vue', 'Segunda geração do site: Vue 3 e Vite'),
      im('sites-empresa', 'atual', 'Versão atual: gerador estático em Python'),
    ],
    links: [{ label: 'Ver o site atual', href: 'https://markdigital.org' }],
    repo: { visibility: 'private' },
  },
  {
    id: 'lagarto',
    tags: ['css', 'html', 'javascript'],
    title: 'Lagarto em Movimento',
    tagline: 'Site de um projeto que celebra as histórias de atletas de Lagarto (SE)',
    problem: 'As práticas esportivas e as histórias dos atletas da cidade não tinham um lugar para serem registradas e vistas.',
    description:
      'Site em Next.js que apresenta o projeto, com galeria de histórias e treinos, explorador de conteúdo e página de envio de submissões. Gerado com apoio do v0 e ajustado por mim.',
    category: 'Sites',
    context: 'Projeto comunitário',
    year: '2026',
    notes: [
      { tech: 'Next.js', role: 'Páginas e galeria.' },
      { tech: 'TypeScript', role: 'Componentes tipados.' },
      { tech: 'Tailwind CSS', role: 'Layout responsivo, com foco em imagens.' },
      { tech: 'v0', role: 'Geração inicial da interface, depois ajustada à mão.' },
    ],
    highlights: ['Galeria de histórias e treinos', 'Layout responsivo com foco em imagem', 'Código público no GitHub'],
    images: [im('lagarto', '1', 'Página inicial do Lagarto em Movimento')],
    links: [{ label: 'Repositório no GitHub', href: 'https://github.com/markyn1/lagartoemmovimento' }],
    repo: { visibility: 'public', href: 'https://github.com/markyn1/lagartoemmovimento' },
  },
  {
    id: 'skytech',
    title: 'Landing page de provedor de internet',
    tagline: 'Página de captação de um provedor de fibra, com planos e WhatsApp',
    problem: 'O provedor precisava de uma página simples, rápida, que levasse o visitante direto para a conversa no WhatsApp.',
    description: 'Landing page estática com seções de planos, sobre, diferenciais e contato, feita em HTML, SCSS e JavaScript, com foco em conversão.',
    category: 'Sites',
    context: 'Para cliente',
    year: '2024',
    notes: [
      { tech: 'HTML', role: 'Estrutura semântica das seções.' },
      { tech: 'SCSS', role: 'Estilos organizados em módulos.' },
      { tech: 'JavaScript', role: 'Menu e interações da página.' },
    ],
    highlights: ['Chamada principal com botão para o WhatsApp', 'Seções de planos e diferenciais', 'Publicada como site estático'],
    images: [im('skytech', '1', 'Página inicial do provedor')],
    links: [{ label: 'Repositório no GitHub', href: 'https://github.com/markyn1/markivy.github.io' }],
    repo: { visibility: 'public', href: 'https://github.com/markyn1/markivy.github.io' },
  },

  /* ---------- Infra e DevOps ---------- */
  {
    id: 'markdigital',
    tags: ['html', 'css', 'javascript'],
    title: 'markdigital.org: site e entrega contínua',
    tagline: 'Site estático gerado em Python, publicado na minha VPS a cada push',
    problem: 'Publicar o site à mão, por FTP ou copiando arquivos, é lento e propenso a erro.',
    description:
      'Site da minha empresa, com landing, 8 estudos de projeto, política de privacidade e SEO. Um workflow do GitHub Actions publica na VPS por uma chave SSH restrita a um único comando.',
    category: 'Infra e DevOps',
    context: 'Projeto da minha empresa',
    year: '2026',
    featured: true,
    notes: [
      { tech: 'Python', role: 'Gerador das páginas, do sitemap e dos dados estruturados.' },
      { tech: 'GitHub Actions', role: 'Publica no push, conectando por SSH ao servidor.' },
      { tech: 'Nginx', role: 'Container nginx servindo os arquivos estáticos.' },
      { tech: 'Nginx Proxy Manager', role: 'Proxy reverso com certificado Let’s Encrypt.' },
      { tech: 'Docker', role: 'Container do site na rede do proxy.' },
      { tech: 'Linux', role: 'VPS Ubuntu, com chave SSH restrita e firewall.' },
    ],
    highlights: [
      'A chave do pipeline só executa o script de sincronização, sem abrir shell',
      'Banner de consentimento de cookies (LGPD), schema.org e Open Graph',
      'Fontes hospedadas no próprio site e imagens em WebP',
    ],
    images: [im('markdigital', 'hero', 'Página inicial do markdigital.org')],
    links: [{ label: 'Ver o site no ar', href: 'https://markdigital.org' }],
    repo: { visibility: 'private' },
  },
  {
    id: 'samba',
    title: 'Servidor de arquivos (Samba)',
    tagline: 'Arquivos da empresa num só lugar, com permissões por pasta',
    problem: 'Arquivos espalhados em pendrives e computadores, cada pessoa com uma versão, sem controle de quem vê o quê.',
    description:
      'Implantação de um servidor de arquivos em Linux com Samba: a equipe acessa pelo protocolo SMB como uma pasta de rede comum, com permissões por usuário e grupo, herança para novos arquivos, acesso remoto por VPN e backup.',
    category: 'Infra e DevOps',
    context: 'Para uma empresa',
    year: '2026',
    notes: [
      { tech: 'Samba (SMB)', role: 'Compartilhamento acessível como pasta de rede no Windows.' },
      { tech: 'Linux', role: 'Usuários, grupos, propriedade de arquivos e máscaras de criação.' },
      { tech: 'VPN', role: 'Acesso remoto por túnel criptografado.' },
      { tech: 'Backup', role: 'Cópia centralizada, fora do computador de cada pessoa.' },
    ],
    highlights: [
      'Permissões por setor, como financeiro e RH',
      'Herança de permissões para novos arquivos e pastas',
      'Diagnóstico de problemas de propriedade, grupos e máscaras',
    ],
    images: [
      im('samba', 'v-pasta', 'Servidor aparecendo como pasta de rede'),
      im('samba', 'v-permissoes', 'Permissões por pasta e por equipe'),
      im('samba', 'v-vpn', 'Acesso remoto por túnel criptografado'),
      im('samba', 'v-backup', 'Backup centralizado'),
    ],
    links: [{ label: 'Estudo completo do projeto', href: MD + 'servidor-de-arquivos/' }],
    repo: { visibility: 'private' },
  },
  {
    id: 'central-atende',
    title: 'Central Atende',
    tagline: 'Central de atendimento em servidor próprio, com times, etiquetas e relatórios',
    problem: 'As conversas com clientes ficavam espalhadas em celulares. Ninguém sabia quem respondeu, e o histórico sumia quando alguém saía da equipe.',
    description:
      'Instalei e configurei uma central de atendimento em servidor próprio, com caixa de entrada compartilhada, times, etiquetas, respostas prontas, contatos e relatórios. Cuidei do container, do proxy, do HTTPS e da configuração.',
    category: 'Infra e DevOps',
    context: 'Instalação e configuração',
    year: '2026',
    notes: [
      { tech: 'Docker', role: 'Aplicação e serviços de apoio em containers.' },
      { tech: 'Nginx Proxy Manager', role: 'Domínio próprio com HTTPS.' },
      { tech: 'Linux', role: 'Servidor, rede e portas.' },
      { tech: 'PostgreSQL e Redis', role: 'Dados e filas da aplicação, mantidos no servidor.' },
    ],
    highlights: ['Caixa de entrada compartilhada, com responsável por conversa', 'Etiquetas, respostas prontas e relatórios por agente', 'Dados mantidos no servidor da empresa'],
    images: [
      im('atende', 'a-conversa-esq', 'Caixa de entrada e conversa aberta'),
      im('atende', 'a-painel-conversa', 'Painel da conversa'),
      im('atende', 'etiquetas', 'Etiquetas'),
      im('atende', 'a-respostas', 'Respostas prontas'),
      im('atende', 'a-relatorios', 'Relatórios'),
    ],
    links: [{ label: 'Estudo completo do projeto', href: MD + 'central-atende/' }],
    repo: { visibility: 'private' },
  },

  /* ---------- Ferramentas ---------- */
  {
    id: 'editorpdf',
    tags: ['python'],
    title: 'Editor de PDF',
    tagline: 'Clique no texto, edite e salve, mantendo fonte, tamanho e cor',
    problem: 'Corrigir um dado num PDF exige refazer o documento ou usar programas pesados e pagos.',
    description:
      'Ferramenta web local para editar PDFs. Em PDF com texto, troca o trecho preservando o estilo. Em PDF escaneado, usa OCR para tornar cada palavra clicável e permite cobrir uma área e escrever por cima. A prévia usa o mesmo código do Salvar.',
    category: 'Ferramentas',
    context: 'Projeto autoral',
    year: '2026',
    featured: true,
    notes: [
      { tech: 'FastAPI', role: 'API que lê, edita e gera o PDF.' },
      { tech: 'PyMuPDF', role: 'Leitura de texto, fontes e posições e escrita das alterações.' },
      { tech: 'RapidOCR', role: 'Reconhecimento de texto em PDF escaneado, palavra por palavra.' },
      { tech: 'ONNX Runtime', role: 'Execução dos modelos de OCR no próprio computador.' },
      { tech: 'JavaScript', role: 'Interface em JavaScript puro, com desfazer e atalhos.' },
    ],
    highlights: [
      'Edição de texto com fonte, tamanho e cor do original',
      'OCR em PDF escaneado e modo cobrir área, com ajuste fino',
      'Prévia igual ao arquivo final',
      'Roda local, sem enviar documentos para a nuvem',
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
    id: 'assets-server',
    title: 'assets-server',
    tagline: 'Servidor mínimo de arquivos públicos, em Docker',
    problem: 'Servir imagens e arquivos estáticos para sites e apps sem montar uma CDN inteira.',
    description:
      'Servidor HTTP em Express que serve imagens e outros arquivos de uma pasta como URLs públicas. Escuta só em 127.0.0.1 por padrão, usa helmet e foi pensado para uso local ou numa VPS com Docker. Licença MIT.',
    category: 'Ferramentas',
    context: 'Código aberto (MIT)',
    year: '2026',
    mark: 'assets/',
    notes: [
      { tech: 'Node.js', role: 'Runtime do servidor.' },
      { tech: 'Express', role: 'Roteamento e entrega de arquivos estáticos.' },
      { tech: 'helmet', role: 'Cabeçalhos de segurança sem bloquear imagens em outros sites.' },
      { tech: 'Docker', role: 'Dockerfile e compose prontos para VPS.' },
    ],
    highlights: ['Qualquer arquivo em assets/ vira uma URL', 'Seguro por padrão: escuta só em 127.0.0.1', 'Licença MIT'],
    images: [
      im('assets-server', 'curl', 'Respostas reais do servidor: cache, segurança e 404 com imagem de reserva'),
    ],
    links: [{ label: 'Repositório no GitHub', href: 'https://github.com/markyn1/assets-server' }],
    repo: { visibility: 'public', href: 'https://github.com/markyn1/assets-server' },
  },
  {
    id: 'base-nuxt',
    title: 'Base Nuxt + Prisma',
    tagline: 'Ponto de partida padronizado para novos sistemas',
    problem: 'Cada projeto novo repetia a mesma configuração de lint, banco, ORM e pipeline.',
    description:
      'Template de início de projeto com Nuxt UI, Prisma, ESLint, pnpm workspace e atualização automática de dependências (Renovate), que serviu de base para os sistemas em Nuxt.',
    category: 'Ferramentas',
    context: 'Template interno',
    year: '2026',
    mark: 'N+P',
    notes: [
      { tech: 'Nuxt UI', role: 'Componentes e tema.' },
      { tech: 'Prisma', role: 'ORM e migrações prontos.' },
      { tech: 'ESLint', role: 'Padrão de código.' },
      { tech: 'Renovate', role: 'Atualização automática de dependências.' },
      { tech: 'GitHub Actions', role: 'Pipeline de verificação.' },
    ],
    highlights: ['Lint e formatação configurados', 'Prisma com adapter pronto', 'Pipeline de verificação no GitHub'],
    images: [
      im('base-nuxt', 'estrutura', 'Arquivos de configuração que já vêm no template'),
    ],
    links: [],
    repo: { visibility: 'private' },
  },

  /* ---------- Acadêmico e estudos ---------- */
  {
    id: 'gestaofrotas',
    title: 'Gestão de frotas (API em Java)',
    tagline: 'API REST para veículos, motoristas e viagens, com cálculo por estratégia',
    problem: 'Controlar frota, motoristas e viagens, com regras de tarifa e reembolso diferentes, exige regras de negócio bem isoladas.',
    description:
      'Trabalho acadêmico do IFS: API em Java 21 com Spring Boot para cadastrar veículos, motoristas e categorias de tarifa e para iniciar e concluir viagens. O cálculo do valor usa o padrão Strategy, com estratégias padrão e de reembolso.',
    category: 'Acadêmico e estudos',
    context: 'Trabalho do IFS',
    year: '2026',
    mark: 'Java',
    notes: [
      { tech: 'Java 21', role: 'Linguagem da API.' },
      { tech: 'Spring Boot', role: 'Camadas controller, service e repository.' },
      { tech: 'JPA e PostgreSQL', role: 'Persistência das entidades.' },
      { tech: 'Strategy', role: 'Padrão de projeto para o cálculo padrão e o de reembolso.' },
      { tech: 'Springdoc OpenAPI', role: 'Documentação interativa da API (Swagger).' },
      { tech: 'Bean Validation', role: 'Validação das entradas, com tratamento global de exceções.' },
    ],
    highlights: ['Regra de negócio isolada em serviços e estratégias', 'Exceções de negócio tratadas de forma centralizada', 'API documentada com OpenAPI'],
    images: [
      im('gestaofrotas', 'camadas', 'Camadas, endpoints e padrão Strategy'),
      im('gestaofrotas', 'strategy', 'Código do padrão Strategy no cálculo da viagem'),
    ],
    links: [],
    repo: { visibility: 'private' },
  },
  {
    id: 'deposito',
    title: 'Depósito: caixa e estoque',
    tagline: 'Primeiro sistema de controle de vendas do dia e estoque',
    problem: 'Um pequeno depósito controlava vendas e estoque no papel.',
    description:
      'Sistema web simples com caixa, estoque e histórico de vendas do dia, em HTML, JavaScript e PHP, com login e páginas protegidas. Foi um dos meus primeiros projetos com back-end.',
    category: 'Acadêmico e estudos',
    context: 'Projeto inicial',
    year: '2023',
    notes: [
      { tech: 'PHP', role: 'Login, sessão e páginas protegidas.' },
      { tech: 'JavaScript', role: 'Lista de vendas e cálculo do total do dia.' },
      { tech: 'HTML e CSS', role: 'Interface escura e simples.' },
    ],
    highlights: ['Caixa com total do dia', 'Estoque e histórico', 'Páginas protegidas por login'],
    images: [im('deposito', '1', 'Tela do caixa')],
    links: [{ label: 'Repositório no GitHub', href: 'https://github.com/markyn1/Deposito' }],
    repo: { visibility: 'public', href: 'https://github.com/markyn1/Deposito' },
  },
  {
    id: 'login-gerenciador',
    title: 'Login com confirmação de e-mail e gerenciador',
    tagline: 'Primeiras APIs em Node.js com Express e Sequelize',
    problem: 'Aprender, na prática, autenticação, ORM e migrações num projeto completo.',
    description:
      'Dois projetos de estudo em Node.js: um sistema de cadastro e login com página de confirmação de e-mail, e um gerenciador com migrações de banco criadas pelo Sequelize CLI.',
    category: 'Acadêmico e estudos',
    context: 'Estudo',
    year: '2023 e 2024',
    mark: 'Node',
    notes: [
      { tech: 'Node.js', role: 'Servidor das aplicações.' },
      { tech: 'Express', role: 'Rotas de cadastro, login e confirmação.' },
      { tech: 'Sequelize', role: 'Modelos e migrações sobre MySQL.' },
      { tech: 'MySQL', role: 'Banco dos usuários e dos dados.' },
    ],
    highlights: ['Cadastro, login e página de confirmação de e-mail', 'Migrações de banco versionadas'],
    images: [
      im('login-gerenciador', 'login', 'Telas de login e de cadastro'),
    ],
    links: [
      { label: 'Login no GitHub', href: 'https://github.com/markyn1/Login' },
      { label: 'Gerenciador no GitHub', href: 'https://github.com/markyn1/gerenciador' },
    ],
    repo: { visibility: 'public', href: 'https://github.com/markyn1/gerenciador' },
  },
  {
    id: 'amigo',
    title: 'Amigo Secreto Feio',
    tagline: 'O site de sorteio de amigo secreto mais feio da internet, de propósito',
    problem: 'Nenhum. É uma brincadeira, feita para testar um CSS exagerado e uma rota de sorteio.',
    description: 'Projeto de diversão em Next.js, com estética proposital de site dos anos 2000 e uma rota de API para o sorteio dos participantes.',
    category: 'Acadêmico e estudos',
    context: 'Projeto de diversão',
    year: '2025',
    notes: [
      { tech: 'Next.js', role: 'Páginas e rota de API do sorteio.' },
      { tech: 'TypeScript', role: 'Tipagem do sorteio e da lista de participantes.' },
      { tech: 'CSS', role: 'Estilo propositalmente exagerado.' },
    ],
    highlights: ['Sorteio com rota de API', 'Humor assumido no visual'],
    images: [im('amigo', '1', 'Página do Amigo Secreto Feio')],
    links: [{ label: 'Repositório no GitHub', href: 'https://github.com/markyn1/amigocecreto' }],
    repo: { visibility: 'public', href: 'https://github.com/markyn1/amigocecreto' },
  },

  /* ---------- Jogos ---------- */
  {
    id: 'fivem',
    title: 'Sistemas para FiveM (Lua e NUI)',
    tagline: 'Servidores de jogo com lobby, equipes, partidas e interface em Vue',
    problem: 'Servidores de jogo precisam de lógica cliente-servidor, estado compartilhado e interfaces que respondam a eventos em tempo real.',
    description:
      'Projetos complementares em que desenvolvi sistemas cliente-servidor em Lua e interfaces NUI com Vue 3 e Vite, integrando o front-end com eventos e a lógica do servidor, com persistência em banco.',
    category: 'Jogos',
    context: 'Projetos complementares',
    year: '2025 e 2026',
    mark: 'Lua',
    notes: [
      { tech: 'Lua', role: 'Scripts de cliente e de servidor.' },
      { tech: 'Vue 3 e Vite', role: 'Interfaces NUI.' },
      { tech: 'ox_lib', role: 'Utilitários e componentes de interface do ecossistema.' },
      { tech: 'oxmysql', role: 'Acesso ao banco MariaDB.' },
    ],
    highlights: ['Lobby, equipes, eventos e partidas, com gerenciamento de estados', 'Interfaces NUI integradas aos eventos do servidor', 'Persistência em banco'],
    images: [
      im('fivem', 'arquitetura', 'Arquitetura: cliente Lua, servidor Lua e interface NUI em Vue'),
    ],
    links: [],
    repo: { visibility: 'private' },
  },
]
