// Atividade do GitHub desenhada como retícula de impressão: um ponto por dia,
// maior quanto mais contribuições. Usado no build (Node) e no navegador.
export const PASSO = 10
export const DIAMETROS = [1.6, 4, 6, 7.8, 9.4]

export const diaDaSemana = (data) => new Date(data + 'T12:00Z').getUTCDay()

// Um traço de comprimento zero com ponta redonda é um ponto. Um <path> por nível.
export function pontos(niveis, inicio) {
  const recuo = diaDaSemana(inicio)
  const linhas = DIAMETROS.map(() => '')
  for (const [i, nivel] of [...niveis].entries()) {
    const casa = i + recuo
    const x = Math.floor(casa / 7) * PASSO + PASSO / 2
    const y = (casa % 7) * PASSO + PASSO / 2
    linhas[nivel] += 'M' + x + ' ' + y + 'h0'
  }
  return linhas
}

export const semanas = (total, inicio) => Math.ceil((total + diaDaSemana(inicio)) / 7)
