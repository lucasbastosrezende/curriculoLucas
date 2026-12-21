const $ = (seletor, raiz = document) => raiz.querySelector(seletor)
const $$ = (seletor, raiz = document) => [...raiz.querySelectorAll(seletor)]
const semAcento = (texto) => texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
const calmo = matchMedia('(prefers-reduced-motion: reduce)')
const largo = matchMedia('(min-width: 900px)')
const espera = (ms) => new Promise((fim) => setTimeout(fim, ms))

for (const botao of $$('[data-copiar]')) {
  const rotulo = $('span', botao)
  const original = rotulo.textContent
  botao.onclick = async () => {
    try {
      await navigator.clipboard.writeText(botao.dataset.copiar)
      rotulo.textContent = 'E-mail copiado'
    } catch {
      rotulo.textContent = botao.dataset.copiar
    }
    await espera(2500)
    rotulo.textContent = original
  }
}

/* Terminal: menu do celular, clique na tela da gravura e Ctrl + K */
const terminal = $('.terminal')
const entrada = $('input', terminal)
const itens = $$('li', terminal)
const visiveis = () => itens.filter((li) => !li.hidden).map((li) => $('a', li))

function filtrarTerminal() {
  const busca = semAcento(entrada.value)
  for (const li of itens) {
    const link = $('a', li)
    li.hidden = !semAcento(link.textContent + ' ' + (link.dataset.busca ?? '')).includes(busca)
  }
  $('p', terminal).hidden = visiveis().length > 0
}
function abrirTerminal(origem) {
  if (terminal.open) return
  entrada.value = ''
  filtrarTerminal()
  const mostrar = () => {
    terminal.showModal()
    // no toque, focar a busca abriria o teclado por cima da lista
    if (matchMedia('(pointer: coarse)').matches) visiveis()[0].focus()
    else entrada.focus()
  }
  const daTela = origem?.classList.contains('tela')
  if (!daTela || calmo.matches || !document.startViewTransition) return mostrar()
  // a tela pequena da gravura cresce até virar o terminal
  origem.style.viewTransitionName = 'terminal'
  const troca = document.startViewTransition(() => {
    origem.style.viewTransitionName = ''
    terminal.style.viewTransitionName = 'terminal'
    mostrar()
  })
  troca.finished.finally(() => (terminal.style.viewTransitionName = ''))
}
for (const botao of $$('[data-terminal]')) botao.onclick = () => abrirTerminal(botao)
entrada.oninput = filtrarTerminal
terminal.onclick = (evento) => {
  if (evento.target === terminal || evento.target.closest('a')) terminal.close()
}
terminal.onkeydown = (evento) => {
  const links = visiveis()
  if (evento.key === 'Enter' && evento.target === entrada) {
    evento.preventDefault()
    links[0]?.click()
  }
  if (evento.key === 'ArrowDown' || evento.key === 'ArrowUp') {
    evento.preventDefault()
    const ordem = [entrada, ...links]
    const passo = evento.key === 'ArrowDown' ? 1 : -1
    ordem[(ordem.indexOf(document.activeElement) + passo + ordem.length) % ordem.length].focus()
  }
}
document.addEventListener('keydown', (evento) => {
  if ((evento.ctrlKey || evento.metaKey) && evento.key.toLowerCase() === 'k') {
    evento.preventDefault()
    if (terminal.open) terminal.close()
    else abrirTerminal()
  }
})

/* Barra: marca a parte em leitura e só mostra o PDF quando o botão da capa sai de vista */
function prepararBarra() {
  const links = new Map($$('.barra nav a[href^="#"]').map((a) => [a.hash.slice(1), a]))
  const partes = new IntersectionObserver(
    (entradas) => {
      for (const { target, isIntersecting } of entradas) {
        if (isIntersecting) links.get(target.id).setAttribute('aria-current', 'true')
        else links.get(target.id).removeAttribute('aria-current')
      }
    },
    { rootMargin: '-35% 0px -64% 0px' },
  )
  for (const id of links.keys()) partes.observe(document.getElementById(id))
  const atalho = $('.barra-acoes a[download]')
  new IntersectionObserver(([capa]) =>
    atalho.classList.toggle('escondido', capa.isIntersecting),
  ).observe($('[data-principal]'))
}

/* Projetos */
function prepararProjetos() {
  const lista = $('.lista')
  const projetos = $$('details', lista)
  const ajustar = () => {
    lista.style.minHeight = ''
    const ficha = $('[open] .ficha', lista)
    if (largo.matches && ficha) lista.style.minHeight = ficha.scrollHeight + 4 + 'px'
  }
  lista.addEventListener(
    'toggle',
    ({ target }) => {
      if (target.open) for (const p of projetos) if (p !== target) p.open = false
      ajustar()
    },
    true,
  )
  lista.addEventListener('click', (evento) => {
    const resumo = evento.target.closest('summary')
    // com a ficha ao lado, sempre há um projeto aberto
    if (resumo && largo.matches && resumo.parentElement.open) evento.preventDefault()
  })
  lista.addEventListener('keydown', (evento) => {
    const atual = projetos.indexOf(evento.target.closest('summary')?.parentElement)
    if (atual < 0 || !['ArrowDown', 'ArrowUp'].includes(evento.key)) return
    evento.preventDefault()
    const passo = evento.key === 'ArrowDown' ? 1 : -1
    const proximo = projetos[(atual + passo + projetos.length) % projetos.length]
    $('summary', proximo).focus()
    if (largo.matches) proximo.open = true
  })
  const revelar = () => {
    const projeto = document.getElementById(location.hash.slice(1))?.closest('.lista details')
    if (projeto) projeto.open = true
  }
  window.addEventListener('hashchange', revelar)
  document.addEventListener('click', (evento) => {
    const link = evento.target.closest('a[href^="#"]')
    const projeto = link && document.getElementById(link.hash.slice(1))?.closest('.lista details')
    if (projeto) projeto.open = true
  })
  largo.addEventListener('change', () => {
    if (largo.matches && !projetos.some((p) => p.open)) projetos[0].open = true
    ajustar()
  })
  window.addEventListener('resize', ajustar)
  if (!largo.matches) projetos[0].open = false
  revelar()
  document.fonts.ready.then(ajustar)
}

/* Tela da gravura: liga, escreve o menu uma vez e para */
async function ligarTela() {
  const tela = $('.tela span')
  const hora = document.createElement('i')
  hora.className = 'hora'
  const relogio = new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Porto_Velho',
    hour: '2-digit',
    minute: '2-digit',
  })
  const marcar = () => (hora.textContent = 'PVH ' + relogio.format(new Date()))
  marcar()
  setInterval(marcar, 20000)
  const menu = document.createElement('i')
  const cursor = document.createElement('i')
  cursor.className = 'cursor'
  tela.append(hora, menu, cursor)
  const texto = '1 experiência\n2 projetos\n3 formação\n4 contato\n> '
  if (calmo.matches) return (menu.textContent = texto)
  await document.fonts.ready
  await espera(500)
  for (const letra of texto) {
    menu.append(letra)
    await espera(letra === '\n' ? 90 : 26)
  }
}

/* Atividade no GitHub: o retrato do build já está na página; aqui ele é atualizado */
function prepararAtividade() {
  const bloco = $('.atividade')
  const desenho = $('.reticula', bloco)
  const leitura = $('[data-leitura]', bloco)
  const legenda = leitura.textContent
  let inicio = bloco.dataset.inicio
  let contagens = bloco.dataset.contagens.split(' ').map(Number)

  const mira = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
  mira.setAttribute('r', '6.4')
  const formato = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
  const ler = (evento) => {
    const area = desenho.getBoundingClientRect()
    const passo = area.height / 7
    const coluna = Math.floor((evento.clientX - area.left) / passo)
    const linha = Math.floor((evento.clientY - area.top) / passo)
    const dia = coluna * 7 + linha - new Date(inicio + 'T12:00Z').getUTCDay()
    if (linha < 0 || linha > 6 || !(dia in contagens)) return soltar()
    mira.setAttribute('cx', coluna * 10 + 5)
    mira.setAttribute('cy', linha * 10 + 5)
    desenho.append(mira)
    const data = new Date(inicio + 'T12:00Z')
    data.setUTCDate(data.getUTCDate() + dia)
    const n = contagens[dia]
    leitura.textContent =
      formato.format(data) + ': ' + (n ? n + (n > 1 ? ' contribuições' : ' contribuição') : 'nenhuma contribuição')
  }
  const soltar = () => {
    mira.remove()
    leitura.textContent = legenda
  }
  desenho.addEventListener('pointermove', ler)
  desenho.addEventListener('pointerdown', ler)
  desenho.addEventListener('pointerleave', soltar)

  async function contribuicoes() {
    const resposta = await fetch('https://github-contributions-api.jogruber.de/v4/lucasbastosrezende?y=last', {
      signal: AbortSignal.timeout(8000),
    })
    const { contributions: dias } = await resposta.json()
    const total = dias.reduce((soma, dia) => soma + dia.count, 0)
    if (!total) return
    const { pontos } = await import('./reticula.js')
    const caminhos = pontos(dias.map((dia) => dia.level), dias[0].date)
    for (const [nivel, d] of caminhos.entries()) $(`[data-n="${nivel}"]`, desenho).setAttribute('d', d)
    inicio = dias[0].date
    contagens = dias.map((dia) => dia.count)
    $('[data-total]', bloco).textContent = total.toLocaleString('pt-BR')
  }
  const perto = new IntersectionObserver(
    (entradas) => {
      if (!entradas.some((entrada) => entrada.isIntersecting)) return
      perto.disconnect()
      contribuicoes().catch(() => {}) // sem rede, fica o retrato do build
    },
    { rootMargin: '500px' },
  )
  perto.observe(bloco)
}

/* Página de certificados */
function prepararArquivo() {
  const campo = $('#busca')
  const contagem = $('[data-contagem]')
  const filtrar = () => {
    const termos = semAcento(campo.value).split(/\s+/)
    let total = 0
    let horas = 0
    for (const ano of $$('.ano')) {
      for (const linha of $$('.linhas > li', ano)) {
        const texto = semAcento(linha.textContent + ' ' + linha.dataset.busca)
        linha.hidden = !termos.every((termo) => texto.includes(termo))
        if (linha.hidden) continue
        total++
        horas += Number(linha.dataset.horas)
      }
      ano.hidden = !$('.linhas > li:not([hidden])', ano)
    }
    contagem.textContent =
      total + (total === 1 ? ' certificado' : ' certificados') + (horas ? ', ' + horas + ' horas' : '')
    $('[data-vazio]').hidden = total > 0
  }
  campo.oninput = filtrar
  window.addEventListener('pageshow', filtrar)
}

if ($('.arquivo')) prepararArquivo()
else {
  prepararBarra()
  prepararProjetos()
  prepararAtividade()
  ligarTela()
}
