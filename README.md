# Portfólio — Marcos Henrique

Portfólio de desenvolvedor full stack, feito em React + Vite + TypeScript.

- Projetos com prints, stack e destaques técnicos (`src/data/projects.ts`)
- Tecnologias agrupadas (`src/data/skills.ts`)
- Dados pessoais e links (`src/data/profile.ts`): preencha `linkedin` e `email` para exibi-los no contato

## Rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/
```

## Publicação

O workflow `.github/workflows/pages.yml` publica no GitHub Pages a cada push na `main`.
O `vite.config.ts` usa `base: './'`, então o mesmo build funciona em qualquer domínio ou subcaminho.
