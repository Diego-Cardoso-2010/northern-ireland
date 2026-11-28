# Northern Ireland — Portal informativo

Site informativo e interativo sobre a Irlanda do Norte, feito com **React + Vite**, 100% frontend (sem backend, banco de dados, login ou APIs pagas) e pronto para a **Vercel**.

## Estrutura do projeto

```
northern-ireland/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── components/
    │   ├── Header.jsx        menu, tema, progresso de rolagem, menu mobile
    │   ├── Hero.jsx          imagem panorâmica, título, botões, parallax discreto
    │   ├── About.jsx         cards informativos + aviso "não confundir"
    │   ├── Attractions.jsx   cards dos lugares + modal "Saiba mais"
    │   ├── History.jsx       timeline interativa (1921, Troubles, 1998)
    │   ├── Curiosities.jsx   Titanic, Game of Thrones, Nárnia
    │   ├── Culture.jsx       cultura e vida + destaque de Belfast
    │   ├── Gallery.jsx       grid + lightbox com navegação
    │   ├── Comparison.jsx    Irlanda do Norte × República da Irlanda
    │   ├── Footer.jsx        descrição, links, créditos, aviso educacional
    │   ├── Modal.jsx         modal acessível reutilizável
    │   ├── SmartImage.jsx    lazy loading, srcset e imagem de reserva
    │   ├── SectionHeading.jsx
    │   └── Icon.jsx          ícones SVG internos
    ├── data/                 todo o conteúdo e as fotos (attractions, curiosities,
    │                         timeline, culture, gallery, images, sections)
    ├── hooks/                useReveal, useScrollState
    └── styles/               global.css, components.css
```

## Instalar e executar

Requer Node.js 18 ou superior.

```bash
npm install
npm run dev        # desenvolvimento em http://localhost:5173
npm run build      # build de produção na pasta dist/
npm run preview    # visualizar o build localmente
```

## Publicar na Vercel

**Pelo GitHub (recomendado)**

1. Envie a pasta do projeto para um repositório no GitHub.
2. Em vercel.com, clique em **Add New → Project** e importe o repositório.
3. A Vercel detecta o Vite sozinha (Build Command `npm run build`, Output Directory `dist`). Clique em **Deploy**.

**Pela CLI**

```bash
npm i -g vercel
vercel          # deploy de pré-visualização
vercel --prod   # deploy de produção
```

## Fotografias e créditos

As fotos vêm do **Wikimedia Commons** e são carregadas por URL (`src/data/images.js`), com miniaturas
redimensionadas pelo próprio Commons (`?width=`). Nada precisa ser baixado, e o rodapé lista os créditos com
link para a página de cada arquivo (autor e licença completos).

Para trocar uma foto, edite a entrada correspondente em `src/data/images.js`. Se uma imagem não carregar,
o site mostra automaticamente um painel verde com o texto alternativo.

> Dica de produção: para não depender de um serviço externo, baixe as fotos, coloque em `public/img/` e
> ajuste `imgUrl()` em `src/data/images.js` para apontar para esses arquivos.

## Acessibilidade e desempenho

- Navegação completa por teclado, link "Pular para o conteúdo", foco visível.
- Timeline como abas (setas, Home, End); modais com foco preso, Esc para fechar e retorno do foco.
- Textos alternativos em todas as imagens e `prefers-reduced-motion` respeitado.
- Imagens com `loading="lazy"`, `srcset`/`sizes` e prioridade alta apenas na imagem do hero.
- Apenas duas dependências de execução (`react` e `react-dom`); JS compilado de ~60 kB (gzip).

Este site tem finalidade informativa e educacional.
