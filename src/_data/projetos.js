// A ordem aqui é a ordem do site. `fluxo` vira o diagrama de uma linha.
// Projetos com `pdf` entram no currículo impresso, na mesma ordem.
export default [
  {
    id: 'tocachat',
    nome: 'TocaChat',
    curto: 'Chat e chamadas, em uso todo dia',
    nota: 'roda no meu servidor, com repositório privado',
    resumo:
      'Minha turma usa o TocaChat todos os dias para conversar, fazer chamadas e compartilhar a tela. Eu desenvolvo os aplicativos e mantenho os serviços no meu servidor.',
    fluxo: ['Apps web, Android e desktop', 'Gateway em Node.js', 'Flask e Socket.IO', 'SQLite e LiveKit'],
    texto:
      'Um teste de carga com oito participantes simulados revelou dois bugs na redução de ruído, e encontrei a causa lendo o código do SDK do LiveKit. Também implementei a edição simultânea de notas, com mesclagem de três versões para ninguém perder o que escreveu. Testes e deploy são automáticos no GitHub Actions.',
    stack: 'Python, Flask, Socket.IO, SQLite, Node.js, WebRTC, LiveKit, Redis, Docker, GitHub Actions, Tauri',
    pdf: {
      titulo: 'plataforma de chat e chamadas',
      quando: '2026',
      texto:
        'Desenvolvo e hospedo a plataforma, em uso diário, com testes e deploy automáticos. Um teste de carga com oito participantes simulados expôs dois bugs na redução de ruído; encontrei a causa lendo o código do SDK do LiveKit.',
      stack: 'Python, Flask, Socket.IO, LiveKit, Node.js, Redis, Docker, GitHub Actions',
    },
  },
  {
    id: 'memoria-viva',
    nome: 'Memória Viva',
    curto: 'Busca em atas e reuniões gravadas',
    nota: '2º lugar no Prêmio Inova Estágio PVH 2026',
    premio: true,
    resumo:
      'Uma decisão da Prefeitura pode estar numa ata em papel ou numa reunião gravada em DVD. Neste protótipo, a pessoa faz uma pergunta e vai direto à página da ata ou ao minuto da gravação.',
    fluxo: ['Atas em papel e DVDs', 'OCR e transcrição', 'Pergunta em português', 'Página ou minuto exato'],
    texto:
      'A demonstração usa dados fictícios. Para o acervo real, propus processar tudo na rede interna da Prefeitura, com as permissões do SEI, em seis meses de implantação e um piloto com os equipamentos disponíveis.',
    stack: 'OCRmyPDF, Tesseract, faster-whisper, pyannote.audio, Qwen2.5 local',
    pdf: {
      titulo: 'busca em atas e reuniões gravadas',
      quando: '2026',
      texto:
        'Protótipo em que a pessoa pergunta e vai direto à página da ata ou ao minuto da gravação. Propus a implantação em seis meses, com processamento na rede interna e as permissões do SEI.',
      stack: 'OCRmyPDF, Tesseract, faster-whisper, Qwen2.5 local',
    },
  },
  {
    id: 'finguia',
    nome: 'FinGuia',
    curto: 'Do Pix na notificação direto ao extrato',
    nota: 'TCC em equipe, como principal desenvolvedor',
    link: 'https://github.com/DevFLeo/FinGuia',
    resumo:
      'Aplicativo Android que lança os gastos sozinho. Desenvolvi a leitura e a classificação das notificações de mais de 40 bancos e carteiras digitais.',
    fluxo: ['Notificação do banco', 'Leitura e classificação', 'Banco local (Room)', 'Extrato e CSV'],
    texto:
      'Fiz cerca de 70% dos commits da equipe. Também são meus as migrações do banco local, a exportação de extratos em CSV, as calculadoras e a carteira de investimentos, com cotações do Yahoo Finance e taxas do Banco Central.',
    stack: 'Kotlin, Jetpack Compose, Room, Retrofit, Coroutines',
    pdf: {
      titulo: 'aplicativo Android de finanças, TCC em equipe',
      quando: '2026',
      texto:
        'Principal desenvolvedor, com cerca de 70% dos commits. Fiz a leitura e a classificação das notificações de mais de 40 bancos e carteiras digitais, as migrações do banco local e a exportação em CSV.',
      stack: 'Kotlin, Jetpack Compose, Room, Retrofit, Coroutines',
    },
  },
  {
    id: 'mira',
    nome: 'MIRA',
    curto: 'Gestão de riscos, feita em hackathon',
    nota: 'hackathon do 3º Conexão Tech.RO, em equipe',
    link: 'https://github.com/lucasbastosrezende/MIRA',
    links: [
      ['Minha contribuição', 'https://github.com/lucasbastosrezende/MIRA/pull/42'],
      ['Relato do hackathon', 'https://www.linkedin.com/feed/update/urn:li:activity:7525609249474011136/'],
    ],
    resumo:
      'No desafio da SETIC de Rondônia, trabalhamos em um sistema para acompanhar riscos e planos de resposta.',
    fluxo: ['Plano de resposta', 'Regra de alçada', 'Gestor aprova com parecer', 'Ou sobe de instância'],
    texto:
      'Integrei a regra que permite ao gestor aprovar um plano com parecer quando o risco está dentro do seu limite de decisão. Acima dele, o sistema encaminha o plano à instância superior. A mudança incluiu a tela de aprovação e testes de API.',
    stack: 'JavaScript, Node.js, SQLite, GitHub',
    pdf: {
      titulo: 'gestão de riscos, desafio da SETIC de Rondônia no hackathon do 3º Conexão Tech.RO',
      quando: '2026',
      texto:
        'Integrei a aprovação de planos conforme a alçada do gestor, com parecer registrado e testes de API.',
      stack: 'JavaScript, Node.js, SQLite',
    },
  },
  {
    id: 'impressao',
    nome: 'Impressão Automatizada',
    curto: 'Impressora USB que cobra no Pix',
    nota: 'TCC',
    link: 'https://github.com/lucasbastosrezende/impressoraAutomatizada',
    resumo:
      'A pessoa manda o arquivo pelo celular, escolhe páginas, cópias e cor, paga no Pix e a impressora USB imprime sozinha.',
    fluxo: ['Arquivo pelo celular', 'Pix no Mercado Pago', 'Impressora USB', 'Arquivo apagado'],
    texto:
      'Pensado para papelarias pequenas e para dar uso a impressoras antigas, sem Wi-Fi. Se o Mercado Pago falhar, há um Pix estático de reserva. A primeira versão, de 2025, foi um protótipo em ASP.NET MVC.',
    stack: 'Python, Flask, Mercado Pago, pdf.js, pdf-lib, SumatraPDF',
    pdf: {
      titulo: 'autoatendimento para impressora USB, TCC',
      quando: '2025 – 2026',
      texto:
        'O cliente envia o arquivo pelo celular, escolhe as opções, paga no Pix e a impressora imprime sozinha.',
      stack: 'Python, Flask, Mercado Pago',
    },
  },
  {
    id: 'transcritor',
    nome: 'Transcritor pt-BR',
    curto: 'Transcreve reuniões sem usar a internet',
    link: 'https://github.com/lucasbastosrezende/transcricaoDeReuniao',
    resumo:
      'Transcreve gravações no próprio computador, separa quem falou e deixa buscar em tudo que já foi transcrito.',
    fluxo: ['Gravação', 'Whisper large-v3-turbo', 'Separação de vozes', 'Busca e 13 formatos'],
    texto:
      'Filtros barram as frases que o modelo inventa no silêncio, e a separação de vozes usa MFCC e clusterização em numpy, sem PyTorch. Gera resumo, capítulos e lista de pendências, com fila de tarefas, texto ao vivo e API REST com token.',
    stack: 'Python, FastAPI, faster-whisper, FFmpeg, numpy, SQLite FTS5',
  },
  {
    id: 'notadasi',
    nome: 'NotaDASI',
    curto: 'O que cada setor da Prefeitura faz',
    nota: 'com a equipe da DASI',
    link: 'https://github.com/DevFLeo/NotaDASI',
    resumo:
      'App da Prefeitura de Porto Velho que organiza o levantamento das competências de cada setor e mostra como o sistema de informações geográficas atende cada uma.',
    fluxo: ['Levantamento por setor', 'Busca em C++ via JNI', 'Lista e filtros', 'Mapa mental'],
    texto:
      'A busca ignora acentos e é escrita em C++. O mesmo código roda no celular e no navegador do PC.',
    stack: 'React Native, TypeScript, C++, Kotlin, Python',
  },
  {
    id: 'ingles-brabo',
    nome: 'Inglês Brabo',
    curto: 'Mascote que explica o inglês da tela',
    link: 'https://github.com/lucasbastosrezende/aprender-ingles-brabo',
    resumo:
      'Um mascote flutua na tela do Windows e explica, em português, o inglês que aparece nela ou que você pergunta em voz alta.',
    fluxo: ['Tela ou voz', 'OCR e fala para texto', 'Modelo no Ollama', 'Resposta falada'],
    texto:
      'Tudo roda no próprio PC, sem API paga. Ajustei a detecção de voz para não disparar com ruído nem cortar a frase no meio.',
    stack: 'Python, PySide, Ollama, faster-whisper, Tesseract, Piper',
  },
  {
    id: 'kalshi',
    nome: 'Painel Kalshi',
    curto: 'Modelo para mercados de previsão',
    link: 'https://github.com/lucasbastosrezende/dinheiro-kalshi',
    resumo:
      'Painel de mercados de previsão sobre o preço do Bitcoin. Calcula a probabilidade de cada contrato e mede a calibração do modelo com Brier score.',
    fluxo: ['Mercados de Bitcoin', 'Probabilidade', 'Brier score', 'Ordem simulada ou real'],
    texto:
      'Só libera ordens reais depois que o modelo passa na validação; até lá, tudo é simulado. Limita a exposição por evento e grava cada ordem no banco antes de enviá-la. Feito sem nenhuma dependência externa.',
    stack: 'Node.js, JavaScript, SQLite',
  },
  {
    id: 'yuki',
    nome: 'Yuki',
    curto: 'Avatar Live2D que conversa por voz',
    nota: 'fork do Open-LLM-VTuber',
    link: 'https://github.com/lucasbastosrezende/yuki-vtuber',
    resumo: 'Personagem Live2D com IA que conversa por voz.',
    fluxo: ['Conversa por voz', 'XTTS v2 e F5-TTS no Colab', 'Avatar Live2D'],
    texto:
      'No meu fork, integrei as vozes XTTS v2 e F5-TTS rodando no Google Colab e ajustei os parâmetros para a fala soar mais natural.',
    stack: 'Python, XTTS v2, F5-TTS, Google Colab',
  },
]
