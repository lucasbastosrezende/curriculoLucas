// Resumo do texto e do estilo do currículo. O pdf.js grava no arquivo e o check.js compara,
// para um PDF velho nunca ir ao ar com o site novo.
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'

export const FONTE = 'FonteDoCurriculo'

export async function assinatura(page) {
  const texto = await page.evaluate(() => {
    const folha = document.querySelector('main')
    const links = [...folha.querySelectorAll('a')].map((a) => a.href)
    return folha.textContent.replace(/\s+/g, ' ') + links.join(' ')
  })
  // No Windows o Git pode trazer o arquivo com CRLF; a assinatura não pode mudar por isso.
  const estilo = (await readFile('src/assets/cv.css', 'utf8')).replaceAll('\r\n', '\n')
  return createHash('sha256').update(texto).update(estilo).digest('hex').slice(0, 16)
}
