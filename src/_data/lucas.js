// Fonte única do site e do PDF. Depois de editar, rode `npm run pdf`.
// `resumo` é o texto do site; `pdf` é o que sai no currículo impresso.
export default {
  nome: 'Lucas Bastos Rezende dos Santos',
  cargo: 'Desenvolvedor back-end',
  cidade: 'Porto Velho, RO',
  site: 'https://curriculolucas.duckdns.org:8444/',
  email: 'lucas.bastos.rezende@hotmail.com',
  github: 'https://github.com/lucasbastosrezende',
  linkedin: 'https://www.linkedin.com/in/lucasbastosrezende/',
  instagram: 'https://www.instagram.com/lucasbas_._/',
  perfil:
    'Desenvolvedor back-end em C#, Python e TypeScript, com dois anos de estágio em sistemas de gestão pública no TCE-RO. Hoje trabalho com dados geográficos e mapas na Prefeitura de Porto Velho e mantenho em servidor próprio o TocaChat, app de chat e chamadas em uso diário. 2º lugar no Prêmio Inova Estágio PVH 2026.',
  empregos: [
    {
      local: 'Prefeitura de Porto Velho',
      setor: 'Secretaria Municipal de Economia (SEMEC)',
      cargo: 'Estagiário do Departamento de Geoprocessamento',
      periodo: 'set 2025 – atual',
      resumo:
        'Trabalho com dados geográficos no QGIS e crio mapas interativos com JavaScript e Leaflet. Colaboro no NotaDASI, app que mostra como os setores da Prefeitura usam o sistema de informações geográficas.',
      pdf: {
        onde: 'Prefeitura de Porto Velho (SEMEC)',
        topicos: [
          'Trabalho com dados geográficos no QGIS e crio mapas interativos com JavaScript e Leaflet.',
          'Colaboro no NotaDASI, aplicativo que mostra como cada setor usa o sistema de informações geográficas.',
        ],
      },
      competencias: ['QGIS', 'Leaflet', 'JavaScript', 'HTML', 'CSS', 'bancos de dados'],
      premio: true,
    },
    {
      local: 'Tribunal de Contas do Estado de Rondônia',
      setor: 'TCE-RO',
      cargo: 'Estágio em Desenvolvimento de Sistemas',
      periodo: 'dez 2022 – dez 2024',
      resumo:
        'Desenvolvi o back-end de sistemas de gestão pública em C#, com o código organizado em MVC e as regras de negócio integradas a bancos de dados relacionais.',
      pdf: {
        onde: 'Tribunal de Contas de Rondônia (TCE-RO)',
        topicos: [
          'Desenvolvi o back-end de sistemas de gestão pública em C#, com o código organizado no padrão MVC.',
          'Integrei as regras de negócio a bancos de dados relacionais.',
        ],
      },
      competencias: ['C#', 'MVC', 'bancos de dados', 'JavaScript', 'HTML', 'CSS', 'suporte técnico'],
    },
    {
      local: 'Advocacia Ferreira',
      setor: 'meio período',
      cargo: 'Analista de Suporte de Redes',
      periodo: 'jan 2021 – set 2022',
      resumo:
        'Instalei e mantive a rede do escritório, configurei os serviços e diagnostiquei problemas de conexão no suporte à equipe.',
      pdf: {
        onde: 'Advocacia Ferreira, meio período',
        topicos: [
          'Instalei e mantive a rede do escritório, configurei os serviços e diagnostiquei problemas de conexão.',
        ],
      },
      competencias: ['instalação e serviços de rede', 'suporte técnico'],
    },
  ],
  formacao: {
    curso: 'Engenharia da Computação',
    local: 'UNISAPIENS, Porto Velho',
    periodo: '2021 – jul 2027 (previsão)',
  },
  // [área, principais (em destaque no site), demais]
  competencias: [
    [
      'Back-end',
      ['C#', '.NET', 'Python', 'Node.js'],
      ['ASP.NET', 'Entity Framework', 'Dapper', 'Flask', 'FastAPI', 'Express', 'APIs REST', 'Socket.IO', 'WebRTC', 'LiveKit'],
    ],
    [
      'Dados e mapas',
      ['PostgreSQL', 'PostGIS', 'QGIS'],
      ['SQL Server', 'MySQL', 'SQLite', 'Redis', 'GeoServer', 'GeoJSON', 'Leaflet', 'OpenLayers'],
    ],
    [
      'Web e aplicativos',
      ['TypeScript', 'React', 'Kotlin'],
      ['JavaScript', 'HTML', 'CSS', 'Bootstrap', 'Next.js', 'React Native', 'Jetpack Compose', 'Room', 'C++', 'Tauri'],
    ],
    [
      'Infraestrutura',
      ['Docker', 'Linux', 'GitHub Actions'],
      ['Git', 'Docker Compose', 'Caddy', 'Windows', 'redes (CCNA 1 e 2)', 'suporte técnico'],
    ],
    ['IA local', ['Ollama', 'faster-whisper'], ['Tesseract (OCR)', 'Piper (voz)']],
    ['Também', [], ['inglês', 'comunicação empresarial']],
  ],
  // Saem da lista do PDF para cada área caber em uma linha.
  foraDoPdf: ['Socket.IO', 'WebRTC', 'LiveKit', 'GeoJSON', 'Bootstrap', 'Room', 'Tauri', 'Docker Compose'],
}
