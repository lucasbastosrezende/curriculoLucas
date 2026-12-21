import { statSync } from 'node:fs'
import Image from '@11ty/eleventy-img'
import * as icons from 'lucide-static'
import * as brands from 'simple-icons'
import sharp from 'sharp'
import { DIAMETROS, PASSO, pontos, semanas } from './src/assets/reticula.js'

// Fontes estáticas: o Chromium só embute TrueType de verdade no PDF quando o peso é fixo.
const FONTES = {
  'libre-franklin': [400, 600],
  'hepta-slab': [800],
  vt323: [400],
}
const fontes = Object.fromEntries(
  Object.entries(FONTES).flatMap(([familia, pesos]) => [
    ...pesos.map((peso) => [
      `node_modules/@fontsource/${familia}/files/${familia}-latin-${peso}-normal.woff2`,
      `fonts/${familia}-${peso}.woff2`,
    ]),
    [`node_modules/@fontsource/${familia}/LICENSE`, `fonts/${familia}-LICENSE.txt`],
  ]),
)

// O LinkedIn saiu das coleções de ícones por questão de marca.
const LINKEDIN =
  '<svg viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd"><path d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zm3.2 3.8a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zM4.6 9.7V20h3.2V9.7zM10 9.7V20h3.2v-5.6c0-3 3.6-3.2 3.6 0V20H20v-6.5c0-5-5-4.8-6.9-2.3V9.7z"/></svg>'

const imagem = (origem, widths, atributos) =>
  Image(origem, {
    widths,
    formats: ['avif', 'webp'],
    sharpAvifOptions: { quality: 58 },
    sharpWebpOptions: { quality: 82 },
    outputDir: 'dist/img',
    urlPath: './img/',
  }).then((imagens) => Image.generateHTML(imagens, { decoding: 'async', ...atributos }))

export default function configure(config) {
  config.addPassthroughCopy({
    'src/assets': 'assets',
    'src/Lucas-Bastos.pdf': 'Lucas-Bastos.pdf',
    'src/og.png': 'og.png',
    'site/uploads': 'uploads',
    ...fontes,
  })
  config.addWatchTarget('src/art')

  config.addFilter('concat', (a, b) => [...a, ...b])
  config.addFilter('menos', (lista, fora) => lista.filter((item) => !fora.includes(item)))
  config.addFilter('milhar', (numero) => numero.toLocaleString('pt-BR'))
  config.addFilter('mesAno', (data) =>
    new Date(data + 'T12:00Z')
      .toLocaleDateString('pt-BR', { month: 'short', year: 'numeric', timeZone: 'UTC' })
      .replace(' de ', ' ')
      .replace('.', ''),
  )
  config.addFilter('json', (valor) => JSON.stringify(valor).replace(/</g, '\\u003c'))
  config.addFilter('semProtocolo', (url) => url.replace(/^https?:\/\/(www\.)?|\/$/g, ''))
  // Versão em texto do gráfico de atividade, para leitores de tela.
  config.addFilter('porMes', ({ inicio, contagens }) => {
    const meses = new Map()
    for (const [i, n] of contagens.split(' ').entries()) {
      const data = new Date(inicio + 'T12:00Z')
      data.setUTCDate(data.getUTCDate() + i)
      const mes = data.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric', timeZone: 'UTC' })
      meses.set(mes, (meses.get(mes) ?? 0) + Number(n))
    }
    return [...meses].filter(([, n]) => n).map(([mes, n]) => mes + ', ' + n).join('; ')
  })
  config.addGlobalData('atualizado', () =>
    new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric', timeZone: 'America/Porto_Velho' }),
  )
  config.addGlobalData('pesoPdf', () => Math.ceil(statSync('src/Lucas-Bastos.pdf').size / 1024))

  // Recorte da foto oficial: menos teto e plateia, mais Lucas.
  config.addGlobalData('fotoPremio', async () => {
    const recorte = await sharp('src/art/lucas-inova-pvh.jpg')
      .rotate()
      .extract({ left: 900, top: 760, width: 1760, height: 2200 })
      .jpeg({ quality: 95 })
      .toBuffer()
    return imagem(recorte, [280, 560], {
      alt: 'Lucas Bastos no auditório durante a cerimônia do Inova Estágio PVH.',
      sizes: '(max-width: 640px) 45vw, 220px',
      loading: 'lazy',
    })
  })

  // O fundo da gravura é quase branco (253). Levado a 255, ela assenta no papel sem caixa em volta.
  config.addAsyncShortcode('madeira', async (sizes) => {
    const limpa = await sharp('src/art/madeira.png').linear(1.03, 0).png().toBuffer()
    return imagem(limpa, [480, 720, 1080, 1402], {
      alt: 'Computador antigo à beira do rio Madeira, ao pôr do sol.',
      sizes,
      fetchpriority: 'high',
    })
  })

  // No PDF a vinheta entra em JPEG, o único formato que o Chromium embute sem descomprimir.
  config.addAsyncShortcode('vinheta', async () => {
    const limpa = await sharp('src/art/madeira.png').linear(1.03, 0).png().toBuffer()
    const imagens = await Image(limpa, {
      widths: [620],
      formats: ['jpeg'],
      sharpJpegOptions: { quality: 80, mozjpeg: true },
      outputDir: 'dist/img',
      urlPath: './img/',
    })
    return Image.generateHTML(imagens, { alt: '' })
  })

  config.addShortcode('icon', (nome) => {
    const svg = nome === 'linkedin' ? LINKEDIN : (brands[nome]?.svg ?? icons[nome])
    if (!svg) throw new Error('Ícone desconhecido: ' + nome)
    return svg.replace(/<title>.*?<\/title>/, '').replace('<svg', '<svg aria-hidden="true"')
  })

  config.addShortcode('reticula', ({ niveis, inicio }) => {
    const largura = semanas(niveis.length, inicio) * PASSO
    const linhas = pontos(niveis, inicio)
      .map((d, nivel) => `<path data-n="${nivel}" stroke-width="${DIAMETROS[nivel]}" d="${d}"/>`)
      .join('')
    return `<svg class="reticula" viewBox="0 0 ${largura} ${7 * PASSO}" stroke-linecap="round" fill="none" aria-hidden="true">${linhas}</svg>`
  })

  return { dir: { input: 'src', output: 'dist' }, templateFormats: ['njk'] }
}
