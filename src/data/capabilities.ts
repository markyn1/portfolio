export type Capability = { id: string; title: string; text: string; projects: string[] }

// Cada capacidade aponta para projetos que a comprovam (ids de projects.ts).
export const capabilities: Capability[] = [
  { id: 'saas', title: 'Sistemas multiempresa (SaaS)', text: 'Isolamento de dados por empresa, cargos, planos, auditoria e painel administrativo.', projects: ['formonline', 'propostas', 'erp', 'contenthub'] },
  { id: 'api', title: 'Back-end e APIs', text: 'APIs REST em Node (NestJS, Nitro), Python (Django, FastAPI) e Java (Spring Boot), com validação e tratamento de erros.', projects: ['contenthub', 'propostas', 'gestaofrotas', 'lacid', 'contentcreator', 'painel'] },
  { id: 'front', title: 'Front-end moderno', text: 'Interfaces responsivas em Vue/Nuxt, React e Next.js, com editores visuais, kanban e dashboards.', projects: ['formonline', 'erp', 'contenthub', 'site-configuravel', 'dashboard-analitico'] },
  { id: 'dados', title: 'Dados, planilhas e analytics', text: 'Importação e tratamento de planilhas, motores de cálculo de regras e painéis por papel de usuário.', projects: ['painel', 'dashboard-analitico', 'erp'] },
  { id: 'ia', title: 'IA e automação de mídia', text: 'Filas de renderização, geração de legenda, transcrição e OCR integrados a produtos reais.', projects: ['contenthub', 'contentcreator', 'editorpdf'] },
  { id: 'devops', title: 'Infraestrutura, DevOps e CI/CD', text: 'Docker, Nginx, HTTPS, VPS em Linux, servidor Samba e pipelines que publicam sozinhos.', projects: ['markdigital', 'samba', 'central-atende', 'dashboard-analitico'] },
  { id: 'seg', title: 'Segurança e controle de acesso', text: 'Papéis e permissões (RBAC), cookies httpOnly, validação com Zod, auditoria e chave de deploy restrita.', projects: ['propostas', 'lacid', 'dashboard-analitico', 'markdigital'] },
  { id: 'auto', title: 'Automação e integrações', text: 'Webhooks, filas de jobs, importação de planilhas e pipelines que tiram trabalho repetitivo das pessoas.', projects: ['formonline', 'contenthub', 'painel', 'markdigital'] },
]
