# Portfólio pessoal

Single Page em React, TypeScript, Vite e Tailwind CSS 4. Não requer backend nem banco de dados.

## Executar

Use Node.js 22 LTS (ou versão compatível com as dependências).

```bash
npm install
npm run dev
```

Abra o endereço exibido pelo Vite. Para gerar a versão de produção: `npm run build`. Para conferir a versão gerada: `npm run preview`.

## Personalizar antes de publicar

Edite `src/data/portfolio.json`: nome, apresentação, formação, experiências, tecnologias e contatos. Preencha os links completos de GitHub e LinkedIn e o e-mail. Para o currículo, coloque `resume.pdf` em `public/` e defina `contact.resume` como `/resume.pdf`. Campos vazios não geram botões.

A lista `projects` começa vazia por decisão de publicar apenas projetos concluídos. Quando o GeFin estiver pronto, adicione um objeto à lista seguindo este exemplo ilustrativo (ajuste os dados reais):

```json
{"id":1,"name":"GeFin","description":"Descrição real do projeto","technologies":["C#",".NET"],"image":"/images/gefin.png","githubUrl":"","demoUrl":""}
```

Coloque imagens em `public/images/`. Não publique dados privados ou credenciais no JSON: ele é enviado ao navegador. Alterações no JSON exigem nova build/publicação.

## Organização

- `src/data`: fonte central de dados.
- `src/types`: interfaces TypeScript.
- `src/components`: elementos reutilizáveis.
- `src/sections`: seções da página.
- `src/hooks`: lógica do tema persistido em localStorage.
- `src/App.tsx`: composição e distribuição de dados via props.
- `src/index.css`: tokens de cores, estilos responsivos e importação do Tailwind.

## Publicação

Crie um repositório GitHub, envie o código e importe o repositório na Vercel usando o preset Vite. Comando de build: `npm run build`; diretório de saída: `dist`. Revise os dados e teste os links antes de publicar.
