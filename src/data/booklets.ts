export type AudienceId = 'criancas' | 'jovens' | 'adultos' | 'idosos';

/** Um público pode ter mais de uma cartilha (ex.: idosos e quem cuida deles). */
export type BookletId = AudienceId | 'idosos-voce';

export interface AudiobookInfo {
  /** Altere para `true` após adicionar o arquivo estático em public/audiobooks/ */
  available: boolean;
  audioUrl: string;
  vttUrl?: string;
  durationLabel: string;
  unavailableReason: string;
}

export interface Booklet {
  id: BookletId;
  audience: AudienceId;
  shortCategory: string;
  audienceLabel: string;
  ageNote: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  pages: string;
  fileSize: string;
  pdfUrl: string;
  /** Omitir quando não houver versão separada para impressão. */
  printPdfUrl?: string;
  printFileSize?: string;
  downloadFilename: string;
  coverUrl: string;
  coverAlt: string;
  audiobook: AudiobookInfo;
  accent: {
    barClass: string;
    pillClass: string;
    stripBgClass: string;
    stripTextClass: string;
    dotColor: string;
  };
}

const DEFAULT_AUDIO_UNAVAILABLE_REASON =
  'Narração em áudio em fase de gravação e revisão. Utilize o Modo Texto Acessível compatível com leitores de tela.';

export const BOOKLETS: Booklet[] = [
  {
    id: 'criancas',
    audience: 'criancas',
    shortCategory: 'Crianças',
    audienceLabel: 'Pais e Responsáveis · Crianças (0 a 7 anos)',
    ageNote: 'Primeira Infância (0–7 anos)',
    title: 'Pequenas Telas, Grandes Cuidados!',
    subtitle: 'Um guia para pais e responsáveis sobre o uso saudável de telas na primeira infância',
    description:
      'Orienta famílias sobre os impactos do uso excessivo de celulares, tablets e televisões no desenvolvimento cognitivo, emocional e social infantil, trazendo recomendações práticas por faixa etária segundo a Sociedade Brasileira de Pediatria (SBP) e diferenciação entre uso acompanhado e sem supervisão.',
    highlights: [
      'Tempo de tela recomendado por idade (SBP 2024)',
      'Uso acompanhado vs. uso sem supervisão',
      'Impactos no brincar, linguagem e sono infantil',
      'Hábitos digitais saudáveis em família',
    ],
    pages: '19 páginas',
    fileSize: '2,5 MB',
    pdfUrl: './cartilhas/criancas-pequenas-telas-grandes-cuidados.pdf',
    printPdfUrl: './cartilhas/criancas-impressao.pdf',
    printFileSize: '20,4 MB',
    downloadFilename: 'Cartilha-Criancas-Pequenas-Telas-Grandes-Cuidados.pdf',
    coverUrl: './covers/criancas.png',
    coverAlt:
      'Capa da cartilha Pequenas Telas, Grandes Cuidados!, da UFMT, com título em azul-marinho e colagens ilustradas de uma televisão antiga, desenho infantil de família de mãos dadas sob o sol, cavalinho de balanço e um gatinho de óculos olhando um celular.',
    audiobook: {
      available: false,
      audioUrl: './audiobooks/criancas.m4a',
      vttUrl: './audiobooks/criancas.vtt',
      durationLabel: 'Em breve',
      unavailableReason: DEFAULT_AUDIO_UNAVAILABLE_REASON,
    },
    accent: {
      barClass: 'bg-cyan-bar',
      pillClass: 'audience-pill bg-cyan-soft text-cyan-ink border border-[#99DCEB]',
      stripBgClass: 'bg-[#0E5A6F] hover:bg-[#0B495B]',
      stripTextClass: 'text-white',
      dotColor: '#51BFD6',
    },
  },
  {
    id: 'jovens',
    audience: 'jovens',
    shortCategory: 'Jovens',
    audienceLabel: 'Adolescentes e Jovens',
    ageNote: 'Redes Sociais, Jogos e Compras',
    title: 'O Golpe Tá Aí, Cai Quem Quer',
    subtitle: 'Guia direto para reconhecer armadilhas nas redes sociais, compras online e relacionamentos',
    description:
      'Linguagem direta e visual para identificar e evitar as fraudes digitais que mais atingem o público jovem: anúncios patrocinados de lojas falsas, roubo de contas, aplicativos maliciosos, falsas vagas de emprego, perfis falsos (catfishing) e chantagem virtual (extorsão sexual).',
    highlights: [
      'Loja online fake e compras seguras fora de ciladas',
      'Prevenção à extorsão sexual (sextorsão)',
      'Aplicativos falsos e roubo de contas',
      'Empregos falsos, desinformação e catfishing',
    ],
    pages: '14 páginas',
    fileSize: '20,0 MB',
    pdfUrl: './cartilhas/jovens-o-golpe-ta-ai.pdf',
    printPdfUrl: './cartilhas/jovens-impressao.pdf',
    printFileSize: '79,8 MB',
    downloadFilename: 'Cartilha-Jovens-O-Golpe-Ta-Ai.pdf',
    coverUrl: './covers/jovens.png',
    coverAlt:
      'Capa da cartilha O Golpe Tá Aí, Cai Quem Quer, com título em letras garrafais azuis, telefone retrô à direita, tachinha vermelha e colagem artística com ilustrações de gatos sobre textura digital pixelada.',
    audiobook: {
      available: false,
      audioUrl: './audiobooks/jovens.m4a',
      vttUrl: './audiobooks/jovens.vtt',
      durationLabel: 'Em breve',
      unavailableReason: DEFAULT_AUDIO_UNAVAILABLE_REASON,
    },
    accent: {
      barClass: 'bg-leaf-bright',
      pillClass: 'audience-pill bg-leaf-soft text-leaf-ink border border-[#A3DFB6]',
      stripBgClass: 'bg-[#18632D] hover:bg-[#124F23]',
      stripTextClass: 'text-white',
      dotColor: '#32A64F',
    },
  },
  {
    id: 'adultos',
    audience: 'adultos',
    shortCategory: 'Adultos',
    audienceLabel: 'Público Adulto',
    ageNote: 'Finanças, WhatsApp e Trabalho',
    title: 'Além da Tela',
    subtitle: 'Guia prático de prevenção a golpes digitais, fraudes financeiras e engenharia social',
    description:
      'Explica como funciona a engenharia social — quando o golpista usa pressa, segredo ou falsas promessas para convencer a vítima — e ensina passo a passo como se proteger contra falsas centrais bancárias, clonagem de WhatsApp, links falsos por SMS e fraudes de compra, venda e investimento.',
    highlights: [
      'Engenharia social e gatilhos de urgência e segredo',
      'Falsa central bancária e golpe do falso entregador',
      'Clonagem de WhatsApp e golpe do "troquei de número"',
      'Falsa venda aprovada, SMS falso e falsos investimentos',
    ],
    pages: '12 páginas',
    fileSize: '12,0 MB',
    pdfUrl: './cartilhas/adultos-alem-da-tela.pdf',
    printPdfUrl: './cartilhas/adultos-impressao.pdf',
    printFileSize: '59,0 MB',
    downloadFilename: 'Cartilha-Adultos-Alem-da-Tela.pdf',
    coverUrl: './covers/adultos.png',
    coverAlt:
      'Capa da cartilha Além da Tela: Guia Prático de Prevenção a Golpes Digitais, exibindo tipografia azul-escura em destaque, gancho de telefone antigo à direita e colagem gráfica com gatos e mosaico digital colorido.',
    audiobook: {
      available: false,
      audioUrl: './audiobooks/adultos.m4a',
      vttUrl: './audiobooks/adultos.vtt',
      durationLabel: 'Em breve',
      unavailableReason: DEFAULT_AUDIO_UNAVAILABLE_REASON,
    },
    accent: {
      barClass: 'bg-navy-header',
      pillClass: 'audience-pill bg-[#E8F0F8] text-navy-header border border-[#AFC9E6]',
      stripBgClass: 'bg-[#0A4273] hover:bg-[#08345C]',
      stripTextClass: 'text-white',
      dotColor: '#0A4273',
    },
  },
  {
    id: 'idosos',
    audience: 'idosos',
    shortCategory: 'Idosos',
    audienceLabel: 'Familiares e Cuidadores de Pessoas Idosas',
    ageNote: 'Para quem cuida: acolhimento e proteção',
    title: 'Golpe Não Tem Idade',
    subtitle: 'Proteja quem você ama com diálogo sem julgamentos e passos simples no celular',
    description:
      'Propõe uma proteção baseada no acolhimento e na parceria familiar — sem proibir o uso do celular nem causar vergonha. Ensina a aplicar a "Regra da Pausa" (Parar, Desligar e Ligar para um familiar), configurar o aparelho em 10 minutos e agir rápido caso um golpe aconteça.',
    highlights: [
      'Ambiente familiar acolhedor e sem julgamentos',
      'A Regra da Pausa: Parar, Desligar e Confirmar',
      'Checklist de 10 minutos para um celular mais seguro',
      'Falsos parentes, falsos bancos e o que fazer se cair em um golpe',
    ],
    pages: '11 páginas',
    fileSize: '8,0 MB',
    pdfUrl: './cartilhas/idosos-golpe-nao-tem-idade.pdf',
    printPdfUrl: './cartilhas/idosos-impressao.pdf',
    printFileSize: '43,8 MB',
    downloadFilename: 'Cartilha-Idosos-Golpe-Nao-Tem-Idade.pdf',
    coverUrl: './covers/idosos.png',
    coverAlt:
      'Capa da cartilha Golpe Não Tem Idade: Proteja Quem Você Ama, com letras recortadas formando a palavra Alô?, telefone de disco antigo, celular clássico, sinal de alerta amarelo e colagem de dois gatos.',
    audiobook: {
      available: false,
      audioUrl: './audiobooks/idosos.m4a',
      vttUrl: './audiobooks/idosos.vtt',
      durationLabel: 'Em breve',
      unavailableReason: DEFAULT_AUDIO_UNAVAILABLE_REASON,
    },
    accent: {
      barClass: 'bg-[#D99B26]',
      pillClass: 'audience-pill bg-gold-soft text-gold-ink border border-[#F3D382]',
      stripBgClass: 'bg-[#7C4D05] hover:bg-[#613B03]',
      stripTextClass: 'text-white',
      dotColor: '#E2C576',
    },
  },
  {
    id: 'idosos-voce',
    audience: 'idosos',
    shortCategory: 'Idosos',
    audienceLabel: 'Pessoas Idosas',
    ageNote: 'Para a própria pessoa idosa',
    title: 'Parece Verdade. Mas É?',
    subtitle: 'Oito situações do dia a dia que merecem uma segunda olhada',
    description:
      'Escrita diretamente para a pessoa idosa, mostra por meio de histórias do cotidiano como agem golpes envolvendo empréstimo consignado, Meu INSS, WhatsApp, banco, cartão, entregas, lojas na internet e falso sequestro — e o que fazer em cada caso: pausar, verificar e pedir ajuda.',
    highlights: [
      'Empréstimo consignado e acesso ao Meu INSS / Gov.br',
      'Falso familiar, falso atendente bancário e falso sequestro',
      'Fraude com cartão, falso delivery e lojas falsas',
      'Percebi que era um golpe: o que fazer e telefones úteis',
    ],
    pages: '14 páginas',
    fileSize: '7,4 MB',
    pdfUrl: './cartilhas/idosos-parece-verdade-mas-e.pdf',
    downloadFilename: 'Cartilha-Idosos-Parece-Verdade-Mas-E.pdf',
    coverUrl: './covers/idosos-parece-verdade.png',
    coverAlt:
      'Capa da cartilha Parece Verdade. Mas É?, com título em letras azuis, mão segurando uma lupa, óculos, xícara de chá, uma coruja e a palavra Psiu! em letras recortadas.',
    audiobook: {
      available: false,
      audioUrl: './audiobooks/idosos-voce.m4a',
      vttUrl: './audiobooks/idosos-voce.vtt',
      durationLabel: 'Em breve',
      unavailableReason: DEFAULT_AUDIO_UNAVAILABLE_REASON,
    },
    accent: {
      barClass: 'bg-[#D99B26]',
      pillClass: 'audience-pill bg-gold-soft text-gold-ink border border-[#F3D382]',
      stripBgClass: 'bg-[#7C4D05] hover:bg-[#613B03]',
      stripTextClass: 'text-white',
      dotColor: '#E2C576',
    },
  },
];
