import type { BookletId } from './booklets';

export interface ChapterBlock {
  type: 'paragraph' | 'alert' | 'protect' | 'checklist' | 'simulation' | 'note';
  heading?: string;
  text?: string;
  items?: string[];
  source?: string;
}

export interface BookletChapter {
  id: string;
  title: string;
  /** Campos opcionais para sincronização futura Read-Along quando o áudio for adicionado */
  startTimeSec?: number;
  endTimeSec?: number;
  blocks: ChapterBlock[];
}

export const BOOKLET_CONTENT: Record<BookletId, BookletChapter[]> = {
  criancas: [
    {
      id: 'infancia-telas',
      title: '1. A Infância e o Mundo das Telas',
      blocks: [
        {
          type: 'paragraph',
          text: 'Celulares, tablets, computadores e televisões fazem parte do cotidiano das famílias. Nos primeiros anos de vida (0 a 7 anos), porém, a criança vive uma etapa essencial de desenvolvimento físico, cognitivo, emocional e social: aprende a falar, caminhar, interagir, reconhecer emoções e explorar o mundo.',
        },
        {
          type: 'alert',
          heading: 'O que se perde quando a tela ocupa tempo demais?',
          items: [
            'Brincar e explorar o ambiente real.',
            'Conversar e interagir com outras pessoas.',
            'Desenvolver a criatividade e a imaginação.',
            'Praticar atividades físicas e construir vínculos afetivos com familiares.',
          ],
        },
        {
          type: 'note',
          heading: 'Uso acompanhado vs. Uso sem supervisão',
          text: 'No uso acompanhado, os responsáveis participam, conversam sobre o conteúdo e ajudam a criança a compreender o que assiste. No uso sem supervisão, a criança navega sozinha, sem controle de conteúdos. A presença de um adulto faz diferença, mas não elimina a necessidade de limites de tempo.',
        },
      ],
    },
    {
      id: 'tempo-recomendado',
      title: '2. Quanto Tempo de Tela é Recomendado? (SBP 2024 e OMS)',
      blocks: [
        {
          type: 'protect',
          heading: 'Limites máximos recomendados por faixa etária',
          items: [
            '0 a 2 anos: Evitar a exposição às telas. A criança precisa de contato humano, estímulos sensoriais, brincadeiras e interação com cuidadores.',
            '2 a 5 anos: Máximo de 1 hora por dia, sempre supervisionado por pais ou responsáveis e com conteúdos adequados à idade.',
            '6 a 7 anos: Máximo de 1 a 2 horas por dia, equilibrado com escola, brincadeiras, descanso e convivência familiar.',
          ],
          source: 'Sociedade Brasileira de Pediatria (2024) e OMS (2019).',
        },
        {
          type: 'note',
          heading: 'Atenção',
          text: 'Esses valores são limites máximos recomendados, não uma meta diária obrigatória. Quanto menor a exposição na primeira infância, melhor.',
        },
      ],
    },
    {
      id: 'riscos-sinais',
      title: '3. Riscos do Excesso e Sinais de Alerta',
      blocks: [
        {
          type: 'alert',
          heading: 'Cinco riscos associados ao excesso de telas',
          items: [
            'Prejuízos ao sono: telas perto da hora de dormir dificultam o adormecer e pioram a qualidade do descanso.',
            'Desenvolvimento da linguagem: menos conversas presenciais reduzem o vocabulário e a comunicação.',
            'Irritabilidade e dificuldades de comportamento ao interromper o uso.',
            'Sedentarismo: substituição de brincadeiras com movimento.',
            'Menos interação social com familiares e outras crianças.',
          ],
        },
        {
          type: 'checklist',
          heading: 'Sinais de que vale rever a rotina',
          items: [
            'Resistência frequente ou crises de irritação ao desligar o celular ou tablet.',
            'Desinteresse por brincadeiras, leitura, atividades físicas e momentos em família.',
            'Alterações no horário ou na qualidade do sono.',
            'Dificuldade constante em se entreter sem um dispositivo digital.',
          ],
        },
      ],
    },
    {
      id: 'supervisao-rotina',
      title: '4. Supervisão Digital e Rotina Saudável',
      blocks: [
        {
          type: 'protect',
          heading: 'Como proteger seu filho no ambiente digital',
          items: [
            'Conheça desenhos, jogos e aplicativos antes de liberar o acesso.',
            'Use ferramentas de controle parental para limitar tempo, downloads e compras.',
            'Desative a reprodução automática (autoplay) para impedir navegação infinita sem mediação.',
            'Proteja a privacidade infantil: evite expor fotos, dados pessoais e rotina da criança publicamente.',
          ],
        },
        {
          type: 'checklist',
          heading: 'Checklist: 8 atitudes para começar hoje',
          items: [
            'Estabeleça horários claros de uso conforme a idade.',
            'Evite telas durante as refeições e de 1 a 2 horas antes de dormir.',
            'Leia histórias, desenhe, monte quebra-cabeças e estimule brincadeiras ao ar livre.',
            'Seja exemplo: reduza o uso constante do celular nos momentos em família.',
            'Procure orientação pediátrica se houver alterações persistentes no sono, fala ou comportamento.',
          ],
        },
      ],
    },
  ],

  jovens: [
    {
      id: 'loja-fake',
      title: '1. Loja Online Fake',
      blocks: [
        {
          type: 'paragraph',
          heading: 'Como funciona',
          text: 'Anúncios patrocinados nas redes sociais levam a sites falsos ou clonados. Você paga (geralmente via Pix ou boleto), mas o produto nunca chega e a loja desaparece.',
        },
        {
          type: 'alert',
          heading: 'Sinais de alerta',
          items: [
            'Preços muito abaixo do mercado.',
            'Link estranho, diferente do endereço oficial da loja.',
            'Pagamento exigido apenas via Pix ou fora da plataforma oficial.',
          ],
        },
        {
          type: 'protect',
          heading: 'Como se proteger',
          items: [
            'Desconfie de ofertas boas demais para ser verdade.',
            'Confira o endereço do site e pesquise a reputação da loja.',
            'Pague sempre dentro de canais oficiais e evite Wi-Fi público em compras.',
          ],
          source: 'G1, Serasa.',
        },
      ],
    },
    {
      id: 'sextorsao-catfishing',
      title: '2. Extorsão Sexual e Catfishing',
      blocks: [
        {
          type: 'paragraph',
          heading: 'Como funcionam',
          text: 'O golpista cria um perfil falso (catfishing) para ganhar confiança rapidamente, conseguir dinheiro ou convencer a vítima a enviar fotos e vídeos íntimos, passando depois a chantageá-la (extorsão sexual).',
        },
        {
          type: 'alert',
          heading: 'Sinais de alerta',
          items: [
            'A pessoa recusa chamadas de vídeo ou ligações.',
            'Elogios excessivos, intimidade rápida demais e informações inconsistentes ao pesquisar.',
            'Insistência na troca de conteúdo íntimo ou pedidos de dinheiro.',
          ],
        },
        {
          type: 'protect',
          heading: 'Como se proteger',
          items: [
            'Reforce a privacidade das redes sociais e não aceite estranhos.',
            'Nunca envie fotos ou vídeos íntimos pela internet.',
            'Se sofrer chantagem: não pague e não negocie. Guarde prints, bloqueie, conte a um adulto de confiança e procure a polícia imediatamente.',
          ],
          source: 'FBI, MPMT.',
        },
      ],
    },
    {
      id: 'apps-contas',
      title: '3. Aplicativos Falsos e Roubo de Contas',
      blocks: [
        {
          type: 'paragraph',
          heading: 'Como funcionam',
          text: 'Apps disfarçados pedem permissões abusivas para roubar dados ou instalar vírus. Já no roubo de contas, mensagens ou páginas falsas imitam redes sociais e bancos para captar senhas e códigos de verificação.',
        },
        {
          type: 'alert',
          heading: 'Sinais de alerta',
          items: [
            'Nome do app ou desenvolvedor estranho, poucos downloads e pedido de permissões desnecessárias.',
            'Códigos de verificação que você não pediu, avisos inesperados de login ou dispositivos desconhecidos conectados.',
          ],
        },
        {
          type: 'protect',
          heading: 'Como se proteger',
          items: [
            'Baixe apps apenas nas lojas oficiais (Google Play e App Store) e nunca instale arquivos APK de sites desconhecidos.',
            'Use senhas fortes e diferentes para cada conta e ative a autenticação em dois fatores (2FA).',
            'Nunca compartilhe códigos recebidos por SMS ou aplicativo.',
          ],
          source: 'Serasa, Polícia Civil, Banco Central.',
        },
      ],
    },
    {
      id: 'desinformacao-empregos',
      title: '4. Desinformação, Sorteios Falsos e Empregos Falsos',
      blocks: [
        {
          type: 'paragraph',
          heading: 'Como funcionam',
          text: 'Manchetes sensacionalistas, promessas de prêmios/sorteios imperdíveis e falsos recrutadores oferecendo salários altos para funções simples servem como isca para roubar dados pessoais, cobrar taxas falsas ou infectar aparelhos.',
        },
        {
          type: 'alert',
          heading: 'Sinais de alerta',
          items: [
            'Títulos chocantes ou urgência para clicar rapidamente em um link.',
            'Vaga com salário alto sem exigir experiência, processo seletivo fácil demais ou e-mail gratuito (Gmail/Hotmail) em vez de corporativo.',
            'Cobrança antecipada de taxas para cursos, exames ou cadastro.',
          ],
        },
        {
          type: 'protect',
          heading: 'Como se proteger',
          items: [
            'Confirme notícias em veículos confiáveis e confirme vagas no site oficial ou LinkedIn da empresa.',
            'Nunca pague para participar de processos seletivos nem envie fotos de documentos antes de validar a empresa.',
          ],
          source: 'WeLiveSecurity, Febraban.',
        },
      ],
    },
    {
      id: 'cai-no-golpe-jovens',
      title: '5. Caí em um Golpe. E Agora?',
      blocks: [
        {
          type: 'checklist',
          heading: '5 passos rápidos de resposta (a culpa não é sua!)',
          items: [
            '1. Ligue imediatamente para o banco pelo canal oficial e peça o MED (Mecanismo Especial de Devolução do Pix) ou estorno do cartão.',
            '2. Guarde todas as provas sem apagar nada: prints de anúncios, perfis, conversas, links e comprovantes.',
            '3. Troque suas senhas (começando pelo e-mail, depois banco e redes sociais) e encerre sessões desconhecidas.',
            '4. Registre um Boletim de Ocorrência na Delegacia Virtual ou Polícia Civil.',
            '5. Denuncie na plataforma e, em compras falsas, procure o Procon MT: (65) 3613-2100 / 151.',
          ],
        },
      ],
    },
  ],

  adultos: [
    {
      id: 'engenharia-social',
      title: '1. Engenharia Social: O Golpista Convence Você',
      blocks: [
        {
          type: 'paragraph',
          text: 'O golpista raramente invade seu celular — ele convence você a entregar dinheiro, senhas ou códigos. Isso se chama engenharia social: fingir ser alguém de confiança e criar uma situação que exige ação imediata.',
        },
        {
          type: 'alert',
          heading: 'Os 4 gatilhos clássicos',
          items: [
            'Pressa: pressão para decidir sem pensar.',
            'Segredo: pedido para não contar a ninguém.',
            'Pedido de dinheiro, senha ou código por mensagem ou ligação.',
            'Oferta boa demais ou prêmio que você não pediu.',
          ],
          source: 'G1, Serasa.',
        },
      ],
    },
    {
      id: 'falsa-central',
      title: '2. Falsa Central Bancária',
      blocks: [
        {
          type: 'paragraph',
          heading: 'Como funciona',
          text: 'O golpista liga fingindo ser do banco, cria urgência sobre uma compra suspeita e pede senha, código de SMS, instalação de app ou envio do cartão por motoboy. Em telefones fixos, pode até manter a linha presa quando você tenta ligar de volta.',
        },
        {
          type: 'protect',
          heading: 'Como se proteger',
          items: [
            'Banco de verdade nunca pede senha, código nem transferência Pix para "conta segura".',
            'Desligue e ligue você mesmo para o número oficial no verso do cartão (de preferência usando outro telefone).',
            'Nunca entregue seu cartão físico a entregadores ou motoboys.',
          ],
          source: 'Febraban, Banco Central.',
        },
      ],
    },
    {
      id: 'golpe-whatsapp',
      title: '3. Golpe do WhatsApp (Clonagem e Perfil Falso)',
      blocks: [
        {
          type: 'paragraph',
          heading: 'Como funciona',
          text: 'Na clonagem, o criminoso pede o código de 6 dígitos enviado por SMS para sequestrar sua conta. No perfil falso, copia sua foto em outro número e diz aos seus contatos que "trocou de número", pedindo um Pix urgente.',
        },
        {
          type: 'protect',
          heading: 'Como se proteger',
          items: [
            'Nunca compartilhe o código de registro de 6 dígitos e ative a Verificação em Duas Etapas (PIN).',
            'Configure sua foto de perfil para ficar visível apenas para "Meus contatos".',
            'Confirme por ligação de voz ou vídeo antes de transferir dinheiro e verifique nome e CPF do destinatário.',
          ],
          source: 'Febraban.',
        },
      ],
    },
    {
      id: 'compras-vendas-sms',
      title: '4. Falsa Venda Aprovada, Loja Falsa e SMS com Link',
      blocks: [
        {
          type: 'alert',
          heading: 'Principais armadilhas no dia a dia',
          items: [
            'Falsa venda aprovada: comprador falso pede seu e-mail, envia comprovante forjado com logotipo da plataforma e cobra "taxa de liberação" via Pix.',
            'Loja virtual falsa: descontos exagerados em endereços que imitam marcas famosas, sem entrega do produto.',
            'SMS com link falso: ameaças de "CPF bloqueado hoje" ou pontos a vencer com links que não terminam em .gov.br ou domínio oficial.',
          ],
        },
        {
          type: 'protect',
          heading: 'Como se proteger',
          items: [
            'Negocie somente no chat oficial da plataforma e só entregue o produto com o saldo confirmado no app oficial.',
            'Não clique em links de SMS: acesse o site oficial digitando o endereço no navegador.',
          ],
          source: 'Febraban, Receita Federal.',
        },
      ],
    },
    {
      id: 'falso-investimento-acao',
      title: '5. Falso Investimento e Como Agir em Caso de Golpe',
      blocks: [
        {
          type: 'paragraph',
          heading: 'Falso investimento',
          text: 'Anúncios e grupos prometem retornos altos e rápidos em painéis simulados; na hora de sacar, exigem uma "taxa de resgate" e bloqueiam a vítima. Consulte sempre se a corretora é autorizada pelo Banco Central (BCB) e pela CVM.',
        },
        {
          type: 'checklist',
          heading: 'Se cair em um golpe: passos imediatos',
          items: [
            'Acione o banco imediatamente e solicite o MED para transferências Pix.',
            'Salve prints, comprovantes, números de telefone e links sem apagar conversas.',
            'Troque senhas (e-mail, banco e redes) e ative 2FA.',
            'Registre Boletim de Ocorrência (Delegacia Virtual) e denuncie no Sem Fraude Gov.BR ou Procon MT: (65) 3613-2100 / 151.',
          ],
        },
      ],
    },
  ],

  idosos: [
    {
      id: 'porque-falar',
      title: '1. Por Que Precisamos Falar Sobre Isso?',
      blocks: [
        {
          type: 'paragraph',
          text: 'Os golpistas estão cada vez mais criativos e usam a pressa e o medo para enganar. A melhor proteção não é proibir o uso do celular, mas sim caminhar junto, acolher e orientar.',
        },
        {
          type: 'simulation',
          heading: 'Transcrição de exemplo visual da cartilha (SMS falso)',
          text: 'Remetente desconhecido (09:41): "URGENTE! Sua conta será bloqueada HOJE. Regularize agora: bit.ly/regulariza-ja". Esse tipo de mensagem busca gerar pânico imediato para induzir o clique em um link falso.',
        },
      ],
    },
    {
      id: 'ambiente-sem-julgamentos',
      title: '2. Ambiente Sem Julgamentos',
      blocks: [
        {
          type: 'paragraph',
          heading: 'Por que importa',
          text: 'Muitas pessoas idosas escondem que caíram em um golpe por vergonha ou medo de levar bronca dos familiares — o que atrasa o bloqueio bancário e aumenta o prejuízo.',
        },
        {
          type: 'protect',
          heading: 'Combinado de acolhimento familiar',
          items: [
            'Deixe claro para o seu familiar: "Se ficar em dúvida ou achar que clicou em algo errado, me avise na hora. Estamos juntos nisso."',
          ],
          source: 'CVM, Idec.',
        },
      ],
    },
    {
      id: 'regra-da-pausa',
      title: '3. A Regra da Pausa (1 → 2 → 3)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Golpistas sempre exigem urgência. Combine que, antes de fazer qualquer Pix, pagar boleto ou passar dados por telefone, seu familiar deve seguir três passos simples:',
        },
        {
          type: 'checklist',
          heading: 'Os 3 passos da Regra da Pausa',
          items: [
            '1. Parar — não agir no susto nem sob pressão.',
            '2. Desligar — encerrar a ligação ou fechar a mensagem suspeita.',
            '3. Ligar para você — confirmar com um familiar de confiança antes de tomar qualquer decisão.',
          ],
          source: 'Febraban / Agência Brasil, Serasa.',
        },
      ],
    },
    {
      id: 'celular-10-min',
      title: '4. Celular Mais Seguro em 10 Minutos',
      blocks: [
        {
          type: 'checklist',
          heading: 'Ajustem juntos estas 3 configurações essenciais',
          items: [
            'Ative a Verificação em Duas Etapas no WhatsApp (Configurações > Conta).',
            'Configure a foto de perfil do WhatsApp para aparecer apenas para "Meus contatos".',
            'Reduza o limite diário do Pix no aplicativo do banco para um valor adequado à rotina.',
          ],
          source: 'WhatsApp, Canaltech, Tecnoblog.',
        },
      ],
    },
    {
      id: 'parentes-bancos',
      title: '5. Parentes em Apuros e Falsos Bancos',
      blocks: [
        {
          type: 'simulation',
          heading: 'Transcrição de exemplo visual da cartilha (WhatsApp falso)',
          text: 'Número desconhecido com foto de familiar (10:02): "Oi mãe! Troquei de número, salva esse aqui. Tô com um problema, preciso pagar uma conta HOJE. Me faz um Pix? Amanhã te devolvo. Não dá pra ligar agora."',
        },
        {
          type: 'alert',
          heading: 'Sinais de alerta e o que o banco NUNCA faz',
          items: [
            'Número novo com foto conhecida, urgência, Pix para conta em nome de terceiros e recusa em atender chamada de vídeo.',
            'O banco NUNCA pede sua senha, NUNCA pede códigos que chegam por SMS e NUNCA manda motoboy buscar cartão na sua casa.',
          ],
        },
        {
          type: 'protect',
          heading: 'Como se proteger',
          items: [
            'Para parentes: ligue para o número antigo ou faça chamada de vídeo para confirmar.',
            'Para bancos: desligue e ligue você mesmo para o número oficial escrito atrás do cartão.',
          ],
          source: 'Idec, Febraban, Agência Brasil.',
        },
      ],
    },
    {
      id: 'caiu-em-golpe-idosos',
      title: '6. Caiu em um Golpe? O Que Fazer Rápido',
      blocks: [
        {
          type: 'checklist',
          heading: 'Atenção e paciência são os melhores antivírus',
          items: [
            '1. Acolha: acalme seu familiar — a culpa é sempre do criminoso.',
            '2. Avise o banco: ligue imediatamente para a central oficial (número atrás do cartão) para bloquear contas e solicitar o MED (Mecanismo Especial de Devolução do Pix).',
            '3. Registre um Boletim de Ocorrência pela internet ou na delegacia mais próxima.',
            'Canais extras de apoio: CISC, Sem Fraude do Gov.BR e Procon MT — (65) 3613-2100 / 151.',
          ],
          source: 'Banco Central, Correio Braziliense.',
        },
      ],
    },
  ],
  'idosos-voce': [
    {
      id: 'voce-guia-rapido',
      title: 'Guia Rápido: o Perigo Nem Sempre Parece Perigoso',
      blocks: [
        {
          type: 'paragraph',
          text: 'Golpistas usam mensagens, ligações e sites que parecem verdadeiros. Fique atento a frases como: "Resolva isso agora!", "Eu já tenho seus dados." e "Só preciso que você faça uma coisa."',
        },
        {
          type: 'checklist',
          heading: 'Se algo parecer estranho, sempre:',
          items: [
            '1. Pause — respire e não se apresse.',
            '2. Verifique — confirme a informação.',
            '3. Peça ajuda — fale com alguém de confiança.',
          ],
        },
        {
          type: 'note',
          heading: 'Para lembrar',
          text: 'Desconfiança também é proteção.',
        },
      ],
    },
    {
      id: 'voce-consignado',
      title: '1. O Desconto que Apareceu sem Explicação (Empréstimo Consignado)',
      blocks: [
        {
          type: 'paragraph',
          heading: 'Como funciona',
          text: 'Dona Rosa consultou o extrato do seu benefício e viu um desconto que não reconhece: um empréstimo consignado que ela nunca pediu.',
        },
        {
          type: 'simulation',
          heading: 'Transcrição de exemplo visual da cartilha (extratos)',
          text: 'Extrato do mês anterior: benefício de R$ 1.518,00, sem descontos. Extrato deste mês: benefício de R$ 1.518,00, empréstimo consignado de - R$ 72,00, valor recebido de R$ 1.446,00.',
        },
        {
          type: 'protect',
          heading: 'O que fazer',
          items: [
            'Confira sempre o extrato do seu benefício.',
            'Viu um desconto que não reconhece? Procure os canais oficiais do banco ou do INSS.',
          ],
          source: 'INSS, Idec.',
        },
        {
          type: 'note',
          heading: 'Para lembrar',
          text: 'Não ignore descontos que você não reconhece.',
        },
      ],
    },
    {
      id: 'voce-meu-inss',
      title: '2. Quem Está Entrando na Sua Conta? (Meu INSS / Gov.br)',
      blocks: [
        {
          type: 'paragraph',
          heading: 'Como funciona',
          text: 'Dona Lúcia acessou o Meu INSS pelo celular e viu um acesso que não reconhece. Ela ficou atenta e decidiu tomar algumas precauções.',
        },
        {
          type: 'simulation',
          heading: 'Transcrição de exemplo visual da cartilha (acessos recentes)',
          text: 'Celular de Lúcia, Cuiabá, hoje, 09:12 (você). Computador, Cuiabá, ontem, 18:40 (você). Aparelho desconhecido, outra cidade, 03:27.',
        },
        {
          type: 'protect',
          heading: 'O que fazer',
          items: [
            'Acesse o Meu INSS ou o Gov.br digitando o endereço no navegador ou pelo aplicativo oficial.',
            'Proteja suas credenciais e mantenha sua senha em sigilo.',
          ],
          source: 'INSS, Gov.br.',
        },
        {
          type: 'note',
          heading: 'Para lembrar',
          text: 'Nunca compartilhe suas senhas ou códigos.',
        },
      ],
    },
    {
      id: 'voce-familiar',
      title: '3. A Foto é Conhecida. Mas Quem Está Escrevendo? (Falso Familiar no WhatsApp)',
      blocks: [
        {
          type: 'paragraph',
          heading: 'Como funciona',
          text: 'Dona Maria recebe uma mensagem do "neto", com a foto de sempre, pedindo dinheiro para uma emergência.',
        },
        {
          type: 'simulation',
          heading: 'Transcrição de exemplo visual da cartilha (WhatsApp falso)',
          text: '"Meu neto" (número desconhecido): "Oi, vó! Troquei de número, salva esse aqui. Tive um problema e preciso de uma ajuda urgente. Pode me transferir um valor agora? Não dá pra ligar."',
        },
        {
          type: 'alert',
          heading: 'Sinais de alerta',
          items: [
            'Número novo usando a foto de alguém da família.',
            'Pedido de dinheiro com urgência.',
            'Pix para conta em nome de outra pessoa.',
            'Foge de ligação e de chamada de vídeo.',
          ],
        },
        {
          type: 'protect',
          heading: 'O que fazer',
          items: [
            'Ligue para o número antigo ou faça uma chamada de vídeo antes de enviar qualquer valor.',
          ],
          source: 'Idec, Agência Brasil.',
        },
        {
          type: 'note',
          heading: 'Para lembrar',
          text: 'Antes de transferir, confirme por outro meio.',
        },
      ],
    },
    {
      id: 'voce-banco',
      title: '4. Uma Ligação que Sabia Demais (Falso Atendente Bancário)',
      blocks: [
        {
          type: 'paragraph',
          heading: 'Como funciona',
          text: 'Dona Laura recebeu uma ligação de alguém que disse ser do banco. A pessoa sabia seu nome e alguns dados pessoais, e pediu que ela instalasse um aplicativo para "resolver um problema na conta".',
        },
        {
          type: 'alert',
          heading: 'O banco NUNCA:',
          items: [
            'Pede que você instale aplicativos.',
            'Pede sua senha ou códigos por SMS.',
            'Manda motoboy buscar cartão.',
          ],
        },
        {
          type: 'protect',
          heading: 'Como se proteger',
          items: [
            'Encerre a chamada.',
            'Depois, fale com o banco por um canal oficial — o número atrás do cartão.',
          ],
          source: 'Febraban, Serasa.',
        },
        {
          type: 'note',
          heading: 'Para lembrar',
          text: 'Banco não pede para instalar app por telefone.',
        },
      ],
    },
    {
      id: 'voce-cartao',
      title: '5. O Valor na Maquininha é o Valor da Compra? (Fraude com Cartão)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Confira antes de aproximar, inserir ou digitar a senha.',
        },
        {
          type: 'paragraph',
          heading: 'Como funciona',
          text: 'Dona Helena percebe que o valor mostrado na maquininha (R$ 87,90) não corresponde ao preço combinado (R$ 49,90). Ela fica atenta e decide conferir antes de pagar.',
        },
        {
          type: 'protect',
          heading: 'O que fazer',
          items: [
            'Confira o valor na tela antes de pagar.',
            'Se algo parecer diferente, cancele e peça ajuda.',
            'Não entregue seu cartão na mão de ninguém.',
          ],
          source: 'Banco Central, Procon.',
        },
        {
          type: 'note',
          heading: 'Para lembrar',
          text: 'Não confirme uma compra sem conferir o valor.',
        },
      ],
    },
    {
      id: 'voce-delivery',
      title: '6. Um Presente Pode Trazer uma Cobrança Escondida (Falso Delivery)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Desconfie de taxas que não foram combinadas.',
        },
        {
          type: 'paragraph',
          heading: 'Como funciona',
          text: 'Dona Helena recebeu uma cesta que não esperava. O entregador disse que era um presente, mas que ela precisaria pagar uma taxa na maquininha para receber.',
        },
        {
          type: 'protect',
          heading: 'O que fazer',
          items: [
            'Pergunte a quem enviou antes de pagar qualquer coisa.',
            'Não entregue o cartão nem informe a senha.',
          ],
          source: 'Procon, Agência Brasil.',
        },
        {
          type: 'note',
          heading: 'Para lembrar',
          text: 'Uma cobrança surpresa merece confirmação.',
        },
      ],
    },
    {
      id: 'voce-lojas',
      title: '7. O Produto Existe. A Loja Também? (Lojas Falsas na Internet)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Antes de comprar, confira os sinais da loja: endereço estranho, preço bom demais e avaliações que não parecem reais.',
        },
        {
          type: 'paragraph',
          heading: 'Como funciona',
          text: 'Dona Helena encontrou um anúncio de um produto que lhe interessou. Antes de pagar, parou para verificar se a loja era confiável.',
        },
        {
          type: 'protect',
          heading: 'O que fazer',
          items: [
            'Pesquise a loja por canais independentes (Reclame Aqui, Procon).',
            'Desconfie de preços muito baixos e confira o endereço do site.',
          ],
          source: 'Procon, Idec.',
        },
        {
          type: 'note',
          heading: 'Para lembrar',
          text: 'Confira a loja antes de informar dados ou pagar.',
        },
      ],
    },
    {
      id: 'voce-sequestro',
      title: '8. A Ligação que Tenta Impedir Você de Pensar (Falso Sequestro)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Respire e confirme antes de agir.',
        },
        {
          type: 'paragraph',
          heading: 'Como funciona',
          text: 'Dona Helena recebe uma ligação inesperada com uma notícia assustadora sobre alguém da família. Quem liga exige pressa e pede que ela não desligue.',
        },
        {
          type: 'protect',
          heading: 'O que fazer',
          items: [
            'Desligue e procure a pessoa por um contato que você já conhece.',
            'Se houver risco imediato, ligue 190.',
          ],
          source: 'Polícia Civil, Agência Brasil.',
        },
        {
          type: 'note',
          heading: 'Para lembrar',
          text: 'Não faça transferências sob pressão.',
        },
      ],
    },
    {
      id: 'voce-e-agora',
      title: '9. Percebi que Era um Golpe. E Agora?',
      blocks: [
        {
          type: 'checklist',
          heading: 'Calma! Veja o que fazer em cada caso',
          items: [
            'Dinheiro: avise o banco pelos canais oficiais e peça o MED (Mecanismo Especial de Devolução do Pix).',
            'Senhas / celular: troque as senhas e proteja suas contas.',
            'Benefício: acesse o Meu INSS por canal oficial ou ligue 135.',
            'Registre um B.O., pela internet ou na delegacia.',
            'Procure o Procon, quando for necessário, para orientação.',
          ],
          source: 'Banco Central, Idec.',
        },
        {
          type: 'note',
          heading: 'Para lembrar',
          text: 'Aja rápido: quanto antes, maiores as chances.',
        },
      ],
    },
    {
      id: 'voce-habitos',
      title: '10. Cinco Hábitos que Fazem Diferença',
      blocks: [
        {
          type: 'checklist',
          heading: 'No dia a dia',
          items: [
            'Pare e respire antes de responder.',
            'Confira mensagens, ligações e endereços de sites.',
            'Nunca compartilhe senhas ou códigos.',
            'Confirme pedidos de dinheiro por outro contato.',
            'Peça ajuda a alguém de confiança.',
          ],
        },
        {
          type: 'protect',
          heading: 'Telefones e canais úteis',
          items: [
            '135 — INSS.',
            '190 — Polícia.',
            '100 — Direitos Humanos.',
            '151 — Procon.',
            'gov.br — Meu INSS.',
            'consumidor.gov.br — Reclamações.',
          ],
        },
      ],
    },
  ],
};
