// Confere o site gerado em dist/ com os mesmos cabeçalhos de produção.
// CV_URL, com barra final, testa um endereço já publicado no lugar do local.
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { readFile, readdir } from 'node:fs/promises'
import { extname } from 'node:path'
import AxeBuilder from '@axe-core/playwright'
import { PDFDict, PDFDocument, PDFName } from 'pdf-lib'
import lucas from '../src/_data/lucas.js'
import projetos from '../src/_data/projetos.js'
import { launch } from './browser.js'
import { assinatura, FONTE } from './assinatura.js'

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
}
const csp = (await readFile('deploy/Caddyfile', 'utf8'))
  .match(/Content-Security-Policy "([^"]+)"/)[1]
  .replace('; upgrade-insecure-requests', '') // a prévia local é http
const servidor = createServer(async (pedido, resposta) => {
  const caminho = decodeURIComponent(new URL(pedido.url, 'http://local').pathname)
  try {
    const corpo = await readFile('dist' + (caminho.endsWith('/') ? caminho + 'index.html' : caminho))
    const tipo = TIPOS[extname(caminho) || '.html'] ?? 'application/octet-stream'
    resposta.writeHead(200, { 'Content-Type': tipo, 'Content-Security-Policy': csp }).end(corpo)
  } catch {
    resposta.writeHead(404).end()
  }
})
await new Promise((pronto) => servidor.listen(0, '127.0.0.1', pronto))
const base = process.env.CV_URL || `http://127.0.0.1:${servidor.address().port}/`
const browser = await launch()
const erros = []

async function abrir(arquivo, opcoes = {}) {
  const contexto = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
    acceptDownloads: true,
    ...opcoes,
  })
  const page = await contexto.newPage()
  page.setDefaultTimeout(8000)
  page.on('pageerror', (erro) => erros.push([arquivo, erro.message]))
  page.on('console', (aviso) => {
    // as APIs do GitHub podem falhar sem quebrar a página; o resto é defeito
    const doGithub = /github/.test(aviso.location().url)
    if (aviso.type() === 'error' && !doGithub) erros.push([arquivo, aviso.text()])
  })
  page.on('response', (r) => {
    if (r.url().startsWith(base) && r.status() >= 400) erros.push([arquivo, r.status(), r.url()])
  })
  await page.goto(base + arquivo)
  if (opcoes.javaScriptEnabled !== false) await page.evaluate(() => document.fonts.ready)
  return page
}
const ancora = (page, id) => page.waitForURL((url) => url.hash === '#' + id)
const fontesDoPremio = (page, secao) =>
  page.locator(secao + ' .premio .fontes a').evaluateAll((links) => links.map((a) => a.href))

async function larguras(arquivo) {
  const page = await abrir(arquivo)
  // inclui os dois lados de cada quebra do CSS
  for (const width of [320, 390, 620, 700, 701, 768, 899, 900, 960, 961, 1024, 1080, 1440]) {
    await page.setViewportSize({ width, height: 850 })
    const sobra = await page.evaluate(() => {
      const fora = [...document.querySelectorAll('body *')].filter(
        (el) => el.checkVisibility() && !el.closest('.oculto, .pular, svg') && el.getBoundingClientRect().right > innerWidth + 1,
      )
      return { pagina: document.documentElement.scrollWidth, fora: fora.map((el) => el.outerHTML.slice(0, 90)) }
    })
    assert.deepEqual(sobra, { pagina: width, fora: [] }, arquivo + ' em ' + width)
  }
  await page.context().close()
}

async function acessibilidade(arquivo, width) {
  const page = await abrir(arquivo, { viewport: { width, height: 850 } })
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze()
  for (const v of violations) erros.push([arquivo, width, v.id, v.nodes.map((no) => no.target)])
  await page.context().close()
}

async function projetosNoDesktop() {
  const page = await abrir('index.html')
  const abertos = () =>
    page.locator('.lista details[open]').evaluateAll((itens) => itens.map((d) => d.querySelector('.ficha').id))
  assert.equal(await page.locator('.lista details').count(), projetos.length)
  assert.deepEqual(await abertos(), [projetos[0].id])
  await page.click('.lista details[open] summary') // com a ficha ao lado, sempre fica um aberto
  assert.deepEqual(await abertos(), [projetos[0].id])
  for (const { id } of projetos) {
    await page.click(`details:has(#${id}) summary`)
    assert.deepEqual(await abertos(), [id])
    const cabe = await page.evaluate((id) => {
      const ficha = document.getElementById(id).getBoundingClientRect()
      const lista = document.querySelector('.lista').getBoundingClientRect()
      return ficha.top >= lista.top && ficha.bottom <= lista.bottom + 1
    }, id)
    assert.ok(cabe, 'a ficha de ' + id + ' sai da moldura')
  }
  await page.focus('.lista summary')
  await page.keyboard.press('ArrowDown')
  assert.deepEqual(await abertos(), [projetos[1].id])

  await page.evaluate(() => scrollTo(0, 0))
  const atalho = page.locator('.barra-acoes a[download]')
  await atalho.waitFor({ state: 'hidden' })
  await page.click('.medalha')
  await ancora(page, 'memoria-viva')
  assert.deepEqual(await abertos(), ['memoria-viva'])
  await atalho.waitFor({ state: 'visible' })
  await page.locator('nav [href="#projetos"][aria-current]').waitFor()
  await page.context().close()

  const direto = await abrir('index.html#finguia')
  assert.ok(await direto.isVisible('#finguia'))
  await direto.context().close()
}

async function terminal() {
  // com movimento, para passar também pela transição que amplia a tela
  const page = await abrir('index.html', {
    reducedMotion: 'no-preference',
    permissions: ['clipboard-read', 'clipboard-write'],
  })
  const janela = page.locator('dialog.terminal')
  await page.click('.tela')
  await janela.waitFor()
  await page.keyboard.type('formacao')
  await page.keyboard.press('Enter')
  await ancora(page, 'formacao')
  await janela.waitFor({ state: 'hidden' })
  await page.keyboard.press('Control+k')
  await janela.waitFor()
  await page.keyboard.type('2') // o número que aparece na tela da gravura
  await page.keyboard.press('Enter')
  await ancora(page, 'projetos')
  await page.keyboard.press('Control+k')
  await janela.waitFor()
  await page.keyboard.type('kotlin') // acha pela tecnologia, não só pelo nome
  assert.ok(await janela.locator('a[href="#finguia"]').isVisible())
  await page.fill('dialog input', 'nada disso existe')
  assert.ok(await janela.locator('p').isVisible())
  await page.fill('dialog input', '')
  await page.keyboard.press('ArrowDown')
  assert.equal(await page.evaluate(() => document.activeElement.hash), '#experiencia')
  await page.keyboard.press('Escape')
  await janela.waitFor({ state: 'hidden' })

  await page.click('.capa [data-copiar]')
  await page.locator('.capa [data-copiar]', { hasText: 'E-mail copiado' }).waitFor()
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), lucas.email)
  assert.match(await page.locator('.tela .hora').textContent(), /^PVH \d\d:\d\d$/)

  const baixando = page.waitForEvent('download')
  await page.click('[data-principal]')
  const arquivo = await (await baixando).path()
  assert.deepEqual(await readFile(arquivo), await readFile('src/Lucas-Bastos.pdf'))
  await page.context().close()
}

async function celular() {
  const page = await abrir('index.html', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
  assert.equal(await page.locator('.lista details[open]').count(), 0)
  await page.tap('.barra [data-terminal]')
  await page.tap('dialog a[href="#projetos"]')
  await ancora(page, 'projetos')
  const resumo = page.locator('details:has(#tocachat) summary')
  await resumo.tap()
  await page.locator('#tocachat').waitFor()
  await resumo.tap()
  await page.locator('#tocachat').waitFor({ state: 'hidden' })
  await page.context().close()
}

async function atividade() {
  const page = await abrir('index.html')
  const desenho = page.locator('.reticula')
  await desenho.scrollIntoViewIfNeeded()
  const legenda = page.locator('[data-leitura]')
  const antes = await legenda.textContent()
  const area = await desenho.boundingBox()
  await page.mouse.move(area.x + area.width / 2, area.y + area.height / 2)
  await legenda.filter({ hasText: /: (nenhuma contribuição|\d+ contribuiç)/ }).waitFor()
  await page.mouse.move(10, 10)
  assert.equal(await legenda.textContent(), antes)
  await page.context().close()
}

async function semJavaScript() {
  const page = await abrir('index.html', { javaScriptEnabled: false, viewport: { width: 390, height: 844 } })
  assert.ok(await page.isVisible('nav [href="#contato"]'))
  assert.equal(await page.locator('[data-terminal]:visible, [data-copiar]:visible').count(), 0)
  await page.click('details:has(#mira) summary')
  assert.ok(await page.isVisible('#mira'))
  const arquivo = await abrir('certificados.html', { javaScriptEnabled: false })
  assert.equal(await arquivo.locator('.linhas > li:visible').count(), 20)
  assert.ok(!(await arquivo.isVisible('.busca')))
  await Promise.all([page.context().close(), arquivo.context().close()])
}

async function certificados() {
  const page = await abrir('certificados.html')
  const inicio = await abrir('index.html#memoria-viva')
  const fontes = await fontesDoPremio(page, '#premio-inova')
  assert.ok(fontes.length >= 3 && fontes.every((href) => href.startsWith('https://')))
  assert.deepEqual(await fontesDoPremio(inicio, '#memoria-viva'), fontes)
  for (const foto of [page.locator('#premio-inova img'), inicio.locator('#memoria-viva img')]) {
    await foto.scrollIntoViewIfNeeded()
    await foto.evaluate((img) => img.decode())
  }
  await inicio.context().close()

  const documentos = await page
    .locator('a[href^="./uploads/"]')
    .evaluateAll((links) => links.map((a) => decodeURIComponent(a.pathname.split('/').pop())))
  const enviados = (await readdir('site/uploads')).filter((nome) => nome.endsWith('.pdf'))
  assert.deepEqual(documentos.sort(), enviados.sort())
  for (const nome of documentos) {
    const resposta = await page.context().request.get(base + 'uploads/' + encodeURIComponent(nome))
    assert.equal((await resposta.body()).toString('ascii', 0, 5), '%PDF-', nome)
  }

  const linhas = page.locator('.linhas > li:visible')
  for (const [termo, quantos] of [['protecao', 1], ['cisco 2024', 2], ['2023', 12], ['zzz', 0], ['', 20]]) {
    await page.fill('#busca', termo)
    assert.equal(await linhas.count(), quantos, 'busca por ' + termo)
    assert.equal(await page.isVisible('[data-vazio]'), quantos === 0)
  }
  await page.context().close()
}

async function pdf() {
  const page = await abrir('cv.html')
  assert.ok(await page.isVisible('[data-imprimir]'))
  const impresso = await page.locator('main').textContent()
  for (const nome of projetos.filter((p) => p.pdf).map((p) => p.nome)) assert.ok(impresso.includes(nome))
  const atual = await assinatura(page)
  await page.context().close()

  const documento = await PDFDocument.load(await readFile('src/Lucas-Bastos.pdf'), { updateMetadata: false })
  assert.equal(documento.getPageCount(), 1)
  assert.equal(documento.getAuthor(), lucas.nome)
  const gravada = documento.getInfoDict().get(PDFName.of(FONTE))?.decodeText()
  assert.equal(gravada, atual, 'O PDF está desatualizado. Rode npm run pdf.')
  const fontes = documento.context
    .enumerateIndirectObjects()
    .filter(([, objeto]) => objeto instanceof PDFDict && objeto.get(PDFName.of('Type')) === PDFName.of('Font'))
    .map(([, fonte]) => fonte.get(PDFName.of('Subtype')).asString())
  assert.ok(fontes.length && !fontes.includes('/Type3'), 'fonte Type 3 atrapalha a leitura automática')
}

const paginas = ['index.html', 'certificados.html', 'cv.html']
const partes = {
  'projetos no desktop': projetosNoDesktop,
  'terminal e e-mail': terminal,
  celular,
  'atividade no GitHub': atividade,
  'sem JavaScript': semJavaScript,
  certificados,
  'currículo em PDF': pdf,
}
for (const arquivo of paginas) {
  partes[arquivo + ' em 13 larguras'] = () => larguras(arquivo)
  for (const width of [390, 1440]) partes[`${arquivo} no axe, ${width}px`] = () => acessibilidade(arquivo, width)
}
// chamadas dentro da página não têm limite próprio: sem prazo, uma travada seguraria tudo
const PRAZO = 45
function comPrazo(parte) {
  let relogio
  const limite = new Promise((_, falhar) => {
    relogio = setTimeout(() => falhar(new Error(`passou de ${PRAZO} s`)), PRAZO * 1000)
  })
  return Promise.race([parte(), limite]).finally(() => clearTimeout(relogio))
}
const nomes = Object.keys(partes)
const resultados = await Promise.allSettled(Object.values(partes).map(comPrazo))
await browser.close()
servidor.close()
servidor.closeAllConnections()
for (const [i, { reason }] of resultados.entries()) {
  if (reason) console.error('FALHOU ' + nomes[i] + '\n' + reason.message + '\n')
  else console.log('ok     ' + nomes[i])
}
for (const erro of erros) console.error('ERRO', JSON.stringify(erro))
process.exitCode = erros.length || resultados.some((r) => r.reason) ? 1 : 0
