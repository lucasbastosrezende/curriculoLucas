# Currículo e portfólio de Lucas Bastos

Site estático em português, com três páginas (início, certificados e versão para impressão) e um PDF de uma página A4. Tudo sai dos mesmos dados. O conteúdo funciona sem JavaScript.

Publicado em https://curriculolucas.duckdns.org:8444.

## Editar

Use Node.js 22 ou superior.

```sh
npm ci
npm run dev
```

Abra http://localhost:8097. Se a porta estiver ocupada, use `npx eleventy --serve --port=8098`. Mudanças em `eleventy.config.js` só valem depois de reiniciar o servidor.

| O que mudar | Onde |
| --- | --- |
| Contatos, empregos, formação, competências | `src/_data/lucas.js` |
| Projetos, com o diagrama e o texto do PDF | `src/_data/projetos.js` |
| Cursos e certificados | `src/_data/certificados.js`, com o arquivo em `site/uploads/` |
| Prêmio e links da cobertura | `src/_data/premio.js` |
| Navegação, rodapé e terminal | `src/_includes/base.njk` |
| Páginas | `src/index.njk`, `src/certificados.njk`, `src/cv.njk` |
| Estilo e interações | `src/assets/` |

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run build` | Grava o site em `dist/`. |
| `npm run pdf` | Gera `src/Lucas-Bastos.pdf` e falha se o texto passar de uma página. |
| `npm run capa` | Gera `src/og.png`, a imagem que aparece ao compartilhar o link. |
| `npm run atividade` | Atualiza o retrato das contribuições no GitHub usado no build. |
| `npm test` | Confere as páginas em 13 larguras, acessibilidade, projetos, terminal, busca, documentos e PDF. |

Depois de mudar qualquer dado do currículo, rode `npm run pdf` e envie o PDF junto com a alteração. Se ele ficar para trás, `npm test` acusa.

Os comandos `pdf`, `capa` e `test` usam o Chromium do Playwright (`npx playwright install chromium`) ou, na falta dele, o Edge. `CV_BROWSER` aceita o caminho de outro navegador compatível. O teste usa a mesma política de segurança do `deploy/Caddyfile`; para conferir o site publicado, defina `CV_URL` com o endereço e a barra final.

## Decisões de design

- Duas tintas, preto e o laranja do sol da gravura, sobre branco. As cores estão no começo de `src/assets/site.css`.
- A tela do computador da gravura é um botão com texto de verdade. Ela abre o terminal, que também responde a Ctrl + K e ao botão Menu no celular.
- No desktop, os projetos aparecem em lista com a ficha ao lado. No celular, a mesma marcação vira sanfona.
- O PDF usa fontes estáticas. Com fontes variáveis, o Chromium grava os textos em um formato que sistemas de triagem leem mal.

## Publicar

`docker compose up -d --build` monta a imagem e sobe o Caddy com HTTPS na porta 8444. O PDF e a imagem de compartilhamento já entram prontos, então o servidor não precisa de navegador. Cada atualização exige um novo build.

Em uma instalação nova, copie `.env.example` para `.env` e preencha o token do DuckDNS. O serviço `duckdns` mantém o endereço apontando para o IP atual.

A pasta `site/` guarda os documentos usados pelo site (`site/uploads/`) e a versão antiga, que fica fora da imagem. O `Caddyfile` da raiz atende a instalação legada.

## Créditos

Fontes [Hepta Slab](https://github.com/mjlagattuta/Hepta-Slab), [Libre Franklin](https://github.com/impallari/Libre-Franklin) e [VT323](https://github.com/phoikoi/VT323), via [Fontsource](https://fontsource.org/), com as licenças em `dist/fonts/`. Ícones de [Lucide](https://lucide.dev/) e [Simple Icons](https://simpleicons.org/).
