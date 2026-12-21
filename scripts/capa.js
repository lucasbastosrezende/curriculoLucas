// Gera src/og.png, a imagem que aparece quando o link é compartilhado, a partir da capa do site.
import { pathToFileURL } from 'node:url'
import sharp from 'sharp'
import { launch } from './browser.js'

const browser = await launch()
let foto
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' })
  await page.goto(pathToFileURL('dist/index.html').href)
  await page.addStyleTag({
    content: `
      .pular, .barra, .abertura, .acoes, .hora, main > :not(.capa), footer { display: none !important }
      .capa { width: 1200px; height: 630px; padding: 0 44px 0 60px; grid-template-columns: 1fr 640px; gap: 0 }
      .capa-texto { position: relative; z-index: 1; padding: 0 }
      h1 { font-size: 138px }
      .cargo { max-width: 12.5em; margin-top: 28px; font-size: 32px; line-height: 1.2 }
      .capa .medalha { margin-top: 26px; font-size: 21px }
      .medalha b { width: 64px; height: 64px; font-size: 27px }
      a.medalha span { max-width: 18em; text-decoration: none }
      .gravura { margin: 0 0 26px -40px }
      .tela span { inset: 19% 5% 4% 16%; font-size: 3.8cqw }
    `,
  })
  await page.evaluate(async () => {
    await document.fonts.ready
    await document.querySelector('.gravura img').decode()
  })
  foto = await page.screenshot()
} finally {
  await browser.close()
}
// duas tintas pedem poucas cores: em paleta o arquivo fica leve para WhatsApp e LinkedIn
const { size } = await sharp(foto).png({ palette: true, colours: 96, dither: 0.6, effort: 10 }).toFile('src/og.png')
console.log('og.png, 1200 x 630,', Math.round(size / 1024), 'KB')
