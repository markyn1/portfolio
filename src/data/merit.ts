// Mérito técnico de cada projeto: o que há de tecnicamente interessante, em linguagem curta.
// Os dois primeiros itens aparecem no cartão; todos aparecem no detalhe do projeto.
export const merit: Record<string, string[]> = {
  formonline: [
    'Multiempresa de verdade: dados isolados por empresa no mesmo banco, com cargos e planos',
    'Nuxt 4 full stack (SSR e API no mesmo projeto) com Prisma e migrações versionadas',
    'Integração aberta por webhooks, com registro de entregas, e motor de automações com gatilhos e ações',
    'Contatos sem duplicidade e importação em massa por CSV',
  ],
  erp: [
    'White label por configuração: marca e módulos mudam sem versão separada do código',
    'Sistema de módulos que liga e desliga funções e resolve dependências entre eles',
    'PWA com GPS e foto para a equipe de rua; um banco e uma instalação Docker por cliente',
    'Permissões por cargo em matriz, aplicadas na API e na interface',
  ],
  propostas: [
    'Status da parcela derivado de datas e recalculado por rotina diária agendada',
    'Auditoria com o valor antes e depois de cada alteração, separada por empresa',
    'Sessão em cookie httpOnly com JWT, senha com bcrypt e isolamento entre empresas',
    'Regras de status e auditoria cobertas por testes; Docker em estágios com migrações na subida',
  ],
  lacid: [
    'Três níveis de acesso com fluxo de rascunho e publicação, aplicado na API',
    'Tipagem ponta a ponta em TypeScript e validação de entradas com Zod',
    'Next.js 15 (App Router) com Auth.js, Prisma e PostgreSQL',
    'Ambiente local pronto com Docker Compose e seed que importa o conteúdo inicial',
  ],
  contenthub: [
    'Fila de renderização com Redis e BullMQ, em worker separado da API',
    'Editor visual de templates (Konva) cujo resultado é renderizado com FFmpeg',
    'Custo de IA registrado por conta, modelo e vídeo',
    'Monorepo com API NestJS, worker e front-end Vue 3',
  ],
  contentcreator: [
    'Pipeline de mídia com FFmpeg e Pillow integrado a dois provedores de IA (OpenAI e Gemini)',
    'API FastAPI modular: autenticação, envios, gerações, designs, resoluções e administração',
    'Controle de uso por tokens e planos',
  ],
  'dashboard-analitico': [
    'Motor de cálculo em JavaScript puro, sem dependências, testado contra dados reais',
    'Controle de acesso por papel e por usuário, com permissões por tela',
    'Entrega contínua com imagem no GHCR, migrações, health check e volta automática se a versão falhar',
    'React 19, TanStack Start, Drizzle ORM e Bun',
  ],
  painel: [
    'Identificador SHA-256 por venda: reimportar a planilha não duplica registros',
    'Tratamento de datas em português e de planilhas Excel com pandas',
    'Django multiempresa, com acesso por empresa e por cargo',
    'Desfazer uma importação inteira feita por engano',
  ],
  'site-configuravel': [
    'Um build por cliente: marca, textos, serviços e formulário vêm de variáveis de ambiente',
    'Tema por variáveis de cor, sem tocar nos componentes',
    'Configuração tipada em TypeScript, com seções opcionais',
  ],
  lagarto: [
    'Next.js com TypeScript e Tailwind, responsivo e com foco em imagens',
    'Interface gerada com v0 e depois revisada e ajustada à mão',
  ],
  markdigital: [
    'Chave SSH do pipeline restrita a um único comando: sem shell aberto no servidor',
    'Gerador de páginas em Python, com sitemap, Open Graph e schema.org',
    'Deploy automático a cada push com GitHub Actions, atrás de Nginx Proxy Manager e Let’s Encrypt',
    'Banner de cookies (LGPD), fontes no próprio site e imagens em WebP',
  ],
  samba: [
    'Permissões por usuário e grupo, com herança para arquivos e pastas novos',
    'Acesso remoto por túnel VPN criptografado',
    'Diagnóstico de propriedade, grupos e máscaras de criação no Linux',
  ],
  'central-atende': [
    'Aplicação em servidor próprio: Docker, PostgreSQL e Redis, com os dados na empresa',
    'Domínio com HTTPS por Nginx Proxy Manager',
    'Instalação e configuração completas: container, proxy, rede e portas',
  ],
  editorpdf: [
    'OCR local com RapidOCR e ONNX Runtime: nenhum documento sai do computador',
    'Edição que preserva fonte, tamanho e cor do original (PyMuPDF)',
    'A prévia usa o mesmo código do Salvar, então o arquivo final é igual ao que se vê',
    'Interface em JavaScript puro, com desfazer e atalhos',
  ],
  'assets-server': [
    'Seguro por padrão: escuta só em 127.0.0.1, com cabeçalhos do helmet e sem listagem de pastas',
    'Cache longo, 404 com imagem de reserva e imagens liberadas para outros sites',
    'Dockerfile e compose prontos para VPS; código aberto sob licença MIT',
  ],
  'base-nuxt': [
    'Padroniza lint, ORM, testes e pipeline para não repetir configuração em cada sistema',
    'Renovate abre pull requests de atualização de dependências automaticamente',
    'pnpm workspace com catálogo de versões, Prisma com adapter e Docker prontos',
  ],
  gestaofrotas: [
    'Padrão Strategy: a regra de cálculo da viagem fica atrás de uma interface, sem if/else espalhado',
    'Camadas separadas (controller, service, repository) e DTOs com Bean Validation',
    'Exceções de negócio tratadas por um handler global; API documentada com OpenAPI',
  ],
  fivem: [
    'Arquitetura em três partes: cliente Lua, servidor Lua e interface NUI em Vue 3',
    'Estado de lobby, equipes e partidas controlado por máquina de estados no servidor',
    'ox_lib e consultas assíncronas ao MariaDB com oxmysql',
  ],
}
