// Atualiza o retrato da atividade no GitHub usado no build.
// O navegador tenta buscar os números do dia; se não conseguir, fica com este retrato.
import { writeFile } from 'node:fs/promises'

const resposta = await fetch(
  'https://github-contributions-api.jogruber.de/v4/lucasbastosrezende?y=last',
  { signal: AbortSignal.timeout(20000) },
)
if (!resposta.ok) throw new Error('API de contribuições respondeu ' + resposta.status)
const { contributions: dias } = await resposta.json()
if (!dias?.length) throw new Error('A API não devolveu nenhum dia')

await writeFile(
  'src/_data/atividade.json',
  JSON.stringify({
    inicio: dias[0].date,
    fim: dias.at(-1).date,
    total: dias.reduce((soma, dia) => soma + dia.count, 0),
    contagens: dias.map((dia) => dia.count).join(' '),
    niveis: dias.map((dia) => dia.level).join(''),
  }) + '\n',
)
console.log(dias[0].date, 'a', dias.at(-1).date, '·', dias.length, 'dias gravados')
