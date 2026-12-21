// Gera src/Lucas-Bastos.pdf a partir de dist/cv.html. Falha se passar de uma página.
import { readFile, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { PDFDocument, PDFHexString, PDFName } from 'pdf-lib'
import lucas from '../src/_data/lucas.js'
import { assinatura, FONTE } from './assinatura.js'
import { launch } from './browser.js'

const browser = await launch()
let bytes, fonte
try {
  const page = await browser.newPage()
  await page.emulateMedia({ media: 'print' })
  await page.goto(pathToFileURL('dist/cv.html').href)
  await page.evaluate(() => document.fonts.ready)
  fonte = await assinatura(page)
  bytes = await page.pdf({ preferCSSPageSize: true, tagged: true, outline: true, printBackground: true })
} finally {
  await browser.close()
}

const pdf = await PDFDocument.load(bytes, { updateMetadata: false })
const paginas = pdf.getPageCount()
if (paginas !== 1) {
  throw new Error(`O currículo ocupou ${paginas} páginas. Corte texto em src/_data ou ajuste src/assets/cv.css.`)
}
const principais = lucas.competencias.flatMap(([, principais]) => principais)
pdf.setTitle(`${lucas.nome}, ${lucas.cargo.toLowerCase()}`, { showInWindowTitleBar: true })
pdf.setAuthor(lucas.nome)
pdf.setSubject(`Currículo de ${lucas.cargo.toLowerCase()} em ${lucas.cidade}`)
pdf.setKeywords([lucas.cargo, ...principais])
pdf.setCreator(lucas.site)
pdf.getInfoDict().set(PDFName.of(FONTE), PDFHexString.fromText(fonte))

const pronto = await pdf.save()
await writeFile('src/Lucas-Bastos.pdf', pronto)
await writeFile('dist/Lucas-Bastos.pdf', await readFile('src/Lucas-Bastos.pdf'))
console.log('Lucas-Bastos.pdf, 1 página,', Math.round(pronto.length / 1024), 'KB')
