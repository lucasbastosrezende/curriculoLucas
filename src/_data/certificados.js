import premio from './premio.js'

const BALTA = [
  ['2023-05-18', '2023-11-14', 'Fundamentos do C#', 12, 'Balta 10'],
  ['2023-11-14', '2023-11-14', 'Fundamentos da Orientação a Objetos', 4, 'Balta 13'],
  ['2023-11-14', '2023-11-14', 'Fundamentos do SQL Server', 3, 'Balta 12'],
  ['2023-11-14', '2023-11-14', 'Acesso a dados com .NET, C#, Dapper e SQL Server', 5, 'Balta 11'],
  ['2023-11-14', '2023-11-14', 'Fundamentos do Entity Framework', 4, 'Balta 9'],
  ['2023-11-14', '2023-11-15', 'Fundamentos do ASP.NET 6', 8, 'Balta 8'],
  [
    '2023-11-14',
    '2023-11-15',
    'Aplicando Orientação a Objetos em Projetos Reais com C# 11 e .NET 7',
    2,
    'Balta 3',
  ],
  ['2023-11-15', '2023-11-15', 'Criando APIs com ASP.NET Core 2.0 e Dapper', 11, 'Balta 1'],
  ['2023-11-15', '2023-11-15', 'Dominando Injeção de Dependência', 3, 'Balta 2'],
  ['2023-11-15', '2023-11-15', 'Refatorando para testes de unidade', 2, 'Balta 4'],
  ['2023-11-15', '2023-11-15', 'Modelando Domínios Ricos', 4, 'Balta 5'],
  ['2023-11-15', '2023-11-15', 'Fundamentos do Azure, Git, GitHub e DevOps', 7, 'Balta 6'],
]
const OTHERS = [
  {
    start: '2024-03-25',
    end: '2024-03-25',
    title: 'Palestras: Anotação de Responsabilidade Técnica, Ética e Certidão de Acervo Técnico',
    org: 'UNISAPIENS, Porto Velho',
    h: 4,
    file: 'certificado 5',
  },
  {
    start: '2024-05-22',
    end: '2024-05-22',
    title: 'Quando a IA se encontra com a inteligência humana',
    org: 'Escola Superior de Contas (ESCon), TCE-RO, online',
    desc: 'Palestra sobre IA como pressuposto para o Controle Externo Orientado por Dados (CEOD).',
    h: 2,
    file: '1ae8af69-8daa-4b10-9fcd-b2149560eb7c',
  },
  {
    start: '2024-05-27',
    end: '2024-05-29',
    title: 'Fórum Nacional: Inovação, Tecnologia e Soluções para o Controle Externo Orientado por Dados',
    org: 'Escola Superior de Contas (ESCon), TCE-RO, online, ao vivo',
    h: 16,
    file: 'd189bfd7-424b-4d7a-b5a7-021fd22638fa',
  },
  {
    start: '2024-07-22',
    end: '2024-07-22',
    title: 'CCNA: Introduction to Networks (ITN)',
    org: 'Cisco Networking Academy, UNISAPIENS',
    desc: 'Certificado em redes de computadores. Credencial verificável no Credly.',
    h: null,
    file: null,
    url: 'https://www.credly.com/badges/275dcc23-a9fb-4016-a52a-7f04bf033433',
  },
  {
    start: '2024-07-31',
    end: '2024-08-01',
    title: 'Fundamentos da Lei Geral de Proteção de Dados',
    org: 'Escola Nacional de Administração Pública (Enap), Escola Virtual.Gov',
    desc: 'Conceitos da LGPD, direitos do titular, tratamento e compartilhamento de dados, dados sensíveis e segurança da informação.',
    h: 15,
    file: 'enap-lgpd-2024',
  },
  {
    start: '2024-12-01',
    end: '2024-12-01',
    when: '2º sem.',
    title: 'CCNA: Switching, Routing, and Wireless Essentials (SRWE)',
    org: 'Cisco Networking Academy, UNISAPIENS',
    desc: 'Segundo módulo do CCNA: switching, roteamento e redes sem fio.',
    h: null,
    file: null,
  },
  {
    start: '2024-10-16',
    end: '2024-10-18',
    title: '1ª Conexão Tech.RO + 21ª Semana Nacional de Ciência e Tecnologia',
    org: 'Porto Velho, RO',
    file: 'certificado 1',
    h: null,
    subs: [
      [
        'Palestra: Inteligência Artificial em Desenvolvimento de Produtos',
        '16/10, 1 h',
        'certificado 2',
      ],
      ['Oficina: Robótica Educacional com Lego', '17/10, 4 h', 'certificado 3'],
      ['Mesa-redonda: Os Desafios do Mercado de Tecnologia', '18/10, 2 h', 'certificado 4'],
    ],
    subH: 7,
  },
  {
    start: '2025-12-10',
    end: '2025-12-11',
    title: '2ª Conferência Municipal de Acompanhamento do Plano Diretor Participativo de Porto Velho',
    org: 'Secretaria Municipal de Economia (SEMEC), Porto Velho',
    h: 12,
    file: 'plano-diretor-pvh-2025',
  },
  {
    start: '2026-08-31',
    end: '2026-09-04',
    title: 'Geoprocessamento Aplicado à Gestão da Educação Pública Municipal',
    org: 'Escola Superior de Contas Conselheiro José Renato da Frota Uchôa (TCE-RO)',
    desc: 'Fundamentos de geoprocessamento e uso de dados geoespaciais na gestão da educação.',
    h: 40,
    file: 'd79e22a7-151f-455d-86f8-32eb22a449b6',
  },
  {
    start: '2026-11-03',
    end: '2026-11-05',
    title: '3ª Conexão Tech.RO',
    org: 'Porto Velho, RO',
    file: null,
    h: null,
    subs: [
      [
        'Oficina: Construindo seu Próprio Agente de IA com LLMs e RAG',
        '03/11, 3 h',
        'techro-2026-agente-ia-rag',
      ],
      [
        'Palestra: Culture hacking no serviço público: a experiência da Setic/RO',
        '04/11, 1 h',
        'techro-2026-culture-hacking',
      ],
      [
        'Palestra: Dados Públicos: O superpoder que ninguém usa, certo?',
        '04/11, 1 h',
        'techro-2026-dados-publicos',
      ],
      [
        'Roda de conversa: Computação aplicada às emergências climáticas no bioma amazônico',
        '05/11, 1 h',
        'techro-2026-emergencias-climaticas',
      ],
    ],
    subH: 6,
  },
  {
    start: '2026-11-09',
    end: '2026-11-13',
    title: 'IX Semana da Computação',
    org: 'Universidade Federal de Rondônia (UNIR), Porto Velho',
    file: 'unir-semana-computacao-2026',
    // As 4 h do minicurso são parte das 40 h do evento.
    h: 40,
    subs: [
      ['Minicurso: Lógica de Programação Básica', '09/11, 4 h', 'unir-logica-programacao-2026'],
    ],
  },
  {
    start: '2026-12-03',
    end: '2026-12-03',
    title: 'Pré-Cheia 2026: Análise e Prognóstico Hidrometeorológico para 2027',
    org: 'Censipam, Ministério da Defesa, online',
    h: 9,
    file: 'pre-cheia-2026',
  },
  {
    start: '2026-11-17',
    end: '2026-12-11',
    award: true,
    title: premio.nome,
    note: '2º lugar',
    org: 'Prefeitura de Porto Velho (SEMAD), Inovação em Processos Internos, modalidade individual',
    url: premio.resultado,
    desc: 'Apresentei o Memória Viva à banca com um protótipo navegável. A busca mostra a página do documento ou o minuto da reunião em que a informação aparece.',
    subs: [
      [
        'Relação preliminar de inscritos',
        'Diário Oficial dos Municípios de RO, edição 4362, 17/11',
        'https://www.diariomunicipal.com.br/arom/materia/4F12AB41',
      ],
      [
        'Homologação dos inscritos',
        'Diário Oficial dos Municípios de RO, edição 4365, 23/11',
        'https://www.diariomunicipal.com.br/arom/materia/3C7A69A4',
      ],
    ],
  },
]

const pdf = (file) => './uploads/' + encodeURIComponent(file) + '.pdf'
const dia = (data) =>
  new Date(data + 'T12:00Z')
    .toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', timeZone: 'UTC' })
    .replace(' de ', ' ')
    .replace('.', '')
const cursos = BALTA.map(([start, end, title, h, file]) => ({
  start,
  end,
  title,
  h,
  file,
  org: 'balta.io',
}))
const items = [...OTHERS, ...cursos].sort((a, b) => b.end.localeCompare(a.end))
for (const item of items) {
  item.href = item.file ? pdf(item.file) : item.url
  item.date = item.when || dia(item.end)
  item.horas = item.h || item.subH || null
  item.subs = item.subs?.map(([title, date, file]) => ({
    title,
    date,
    href: file.startsWith('https:') ? file : pdf(file),
  }))
}
const certificados = items.filter((item) => !item.award)
const somar = (lista) => lista.reduce((total, item) => total + (item.horas || 0), 0)
const achar = (trecho) => {
  const item = certificados.find((c) => c.title.includes(trecho))
  if (!item) throw new Error('Certificado ausente: ' + trecho)
  return item
}
const geo = achar('Geoprocessamento Aplicado')
const lgpd = achar('Lei Geral de Prote')
const unir = achar('IX Semana da Computação')
const techro = achar('3ª Conexão Tech.RO')

export default {
  anos: [...new Set(certificados.map((item) => item.end.slice(0, 4)))].map((ano) => {
    const doAno = certificados.filter((item) => item.end.startsWith(ano))
    return { ano, items: doAno, horas: somar(doAno) }
  }),
  horas: somar(certificados),
  total: certificados.length,
  premio: items.find((item) => item.award),
  // Resumo usado na página inicial e no PDF.
  destaques: [
    {
      titulo: 'CCNA 1 e 2: redes, switching e roteamento',
      detalhe: 'Cisco Networking Academy, 2024',
      href: achar('Introduction to Networks').href,
    },
    {
      titulo: geo.title,
      detalhe: 'Escola Superior de Contas do TCE-RO, ' + geo.h + '\u00a0h, 2026',
      curto: 'ESCon, TCE-RO, ' + geo.h + '\u00a0h, 2026',
      href: geo.href,
    },
    {
      titulo: unir.title,
      detalhe: 'UNIR, ' + unir.h + '\u00a0h, 2026',
      href: unir.href,
    },
    {
      titulo: techro.title + ': oficina de agente de IA com LLMs e RAG',
      detalhe: 'Com duas palestras e uma roda de conversa, ' + techro.horas + '\u00a0h, 2026',
      curto: techro.horas + '\u00a0h, 2026',
      href: './certificados.html#ano-2026',
    },
    {
      titulo: 'C# e .NET, ' + cursos.length + ' cursos',
      detalhe: 'balta.io, ' + somar(cursos) + '\u00a0h, 2023',
      href: './certificados.html#ano-2023',
    },
    { titulo: lgpd.title, detalhe: 'Enap, ' + lgpd.h + '\u00a0h, 2024', href: lgpd.href },
  ],
}
