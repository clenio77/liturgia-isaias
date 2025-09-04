// Base de Dados de Leituras Completas
// Contém textos integrais das leituras litúrgicas

export interface CompleteReading {
  reference: string;
  title: string;
  text: string;
  type: 'first' | 'psalm' | 'second' | 'gospel' | 'antiphon';
  source: string;
  translation: string;
}

export interface CompleteDailyReadings {
  date: string;
  liturgicalDate: string;
  season: string;
  celebration: string;
  color: string;
  readings: CompleteReading[];
  saint?: string;
  memorial?: string;
  notes?: string;
}

// Base de dados com leituras completas
const completeReadingsDatabase: Record<string, CompleteDailyReadings> = {
  // Domingo de Ramos - 2025
  '2025-04-13': {
    date: '2025-04-13',
    liturgicalDate: 'Domingo de Ramos da Paixão do Senhor',
    season: 'Tempo da Quaresma',
    celebration: 'Domingo de Ramos',
    color: 'vermelho',
    readings: [
      {
        reference: 'Is 50,4-7',
        title: 'Primeira Leitura',
        text: 'O Senhor Deus deu-me uma língua de discípulo, para que eu saiba consolar o cansado com uma palavra. Ele desperta-me todas as manhãs, desperta-me o ouvido para que eu escute como um discípulo. O Senhor Deus abriu-me os ouvidos, e eu não resisti, não recuei. Ofereci as costas aos que me batiam, as faces aos que me arrancavam a barba. Não escondi o rosto dos insultos e cuspidelas. Mas o Senhor Deus vem em meu auxílio, por isso não fico envergonhado; por isso tornei o meu rosto duro como pedra, sabendo que não ficarei confundido.',
        type: 'first',
        source: 'Isaías',
        translation: 'Bíblia de Jerusalém'
      },
      {
        reference: 'Sl 21(22),8-9.17-18a.19-20.23-24 (R. 2a)',
        title: 'Salmo Responsorial',
        text: 'R. Meu Deus, meu Deus, por que me abandonastes?\n\nTodos os que me veem zombam de mim, torcem os lábios e meneiam a cabeça: "Confiou no Senhor, que o livre! Que o salve, se é seu amigo!"\n\nCães numerosos me cercam, um bando de malfeitores me rodeia. Transpassaram minhas mãos e meus pés, posso contar todos os meus ossos.\n\nRepartem entre si minhas vestes e sorteiam minha túnica. Mas vós, Senhor, não vos afasteis de mim, vós que sois minha força, vinde logo em meu auxílio!\n\nVou proclamar vosso nome aos meus irmãos, vou louvar-vos no meio da assembleia. Vós que temeis o Senhor, louvai-o! Todos vós, descendentes de Jacó, glorificai-o!',
        type: 'psalm',
        source: 'Salmo 22',
        translation: 'Bíblia de Jerusalém'
      },
      {
        reference: 'Fl 2,6-11',
        title: 'Segunda Leitura',
        text: 'Cristo Jesus, existindo em condição divina, não fez do ser igual a Deus uma usurpação, mas esvaziou-se a si mesmo, assumindo a condição de servo, tornando-se semelhante aos homens. E, encontrado em aspecto humano, humilhou-se a si mesmo, tornando-se obediente até a morte, e morte de cruz. Por isso, Deus o exaltou soberanamente e lhe deu o nome que está acima de todo nome, para que, ao nome de Jesus, se dobre todo joelho, no céu, na terra e nos abismos, e toda língua confesse que Jesus Cristo é o Senhor, para a glória de Deus Pai.',
        type: 'second',
        source: 'Filipenses',
        translation: 'Bíblia de Jerusalém'
      },
      {
        reference: 'Mc 14,1-15,47',
        title: 'Evangelho da Paixão',
        text: 'Faltavam dois dias para a Páscoa e os Ázimos. Os sumos sacerdotes e os escribas procuravam um meio de prender Jesus à traição e matá-lo. Diziam: "Não durante a festa, para que não haja tumulto no povo".\n\nEstando Jesus em Betânia, na casa de Simão, o leproso, e estando à mesa, veio uma mulher com um vaso de alabastro cheio de perfume de nardo puro, muito caro. Quebrando o vaso, derramou o perfume sobre a cabeça de Jesus. Alguns se indignaram entre si: "Para que este desperdício de perfume? Este perfume poderia ser vendido por mais de trezentos denários e dado aos pobres". E murmuravam contra ela.\n\nMas Jesus disse: "Deixai-a! Por que a molestais? Ela praticou uma boa ação para comigo. Os pobres sempre os tereis convosco e podereis fazer-lhes bem quando quiserdes, mas a mim nem sempre me tereis. Ela fez o que pôde: antecipou-se a ungir meu corpo para a sepultura. Em verdade vos digo: onde quer que for pregado o Evangelho, em todo o mundo, será contado o que ela fez, em sua memória".',
        type: 'gospel',
        source: 'Marcos',
        translation: 'Bíblia de Jerusalém'
      }
    ],
    notes: 'Domingo de Ramos marca o início da Semana Santa, celebrando a entrada triunfal de Jesus em Jerusalém e sua Paixão.'
  },

  // Natal - 2024
  '2024-12-25': {
    date: '2024-12-25',
    liturgicalDate: 'Natal do Senhor - Missa do Dia',
    season: 'Tempo do Natal',
    celebration: 'Solenidade do Natal',
    color: 'branco',
    readings: [
      {
        reference: 'Is 52,7-10',
        title: 'Primeira Leitura',
        text: 'Como são belos, sobre os montes, os pés do mensageiro que anuncia a paz, que traz boas notícias, que anuncia a salvação, que diz a Sião: "O teu Deus reina!" Escuta! Os teus vigias levantam a voz e juntos exultam de alegria, porque veem com os próprios olhos o Senhor que volta a Sião. Rompei em gritos de alegria, ruínas de Jerusalém! Porque o Senhor consolou o seu povo, resgatou Jerusalém. O Senhor mostrou o seu braço santo aos olhos de todas as nações, e todos os confins da terra verão a salvação do nosso Deus.',
        type: 'first',
        source: 'Isaías',
        translation: 'Bíblia de Jerusalém'
      },
      {
        reference: 'Sl 97(98),1.2-3ab.3cd-4.5-6 (R. 3cd)',
        title: 'Salmo Responsorial',
        text: 'R. Os confins do universo contemplaram a salvação do nosso Deus.\n\nCantai ao Senhor Deus um canto novo, porque ele fez prodígios! Sua direita e seu braço santo alcançaram-lhe a vitória.\n\nO Senhor fez conhecer a salvação, revelou sua justiça às nações. Recordou-se de seu amor e fidelidade em favor da casa de Israel.\n\nOs confins do universo contemplaram a salvação do nosso Deus. Aclamai o Senhor Deus, ó terra inteira, alegrai-vos, exultai de alegria!\n\nCantai salmos ao Senhor ao som da harpa, da harpa e da lira sonora! Ao som da trombeta e da trompa, aclamai o Senhor, o nosso Rei!',
        type: 'psalm',
        source: 'Salmo 98',
        translation: 'Bíblia de Jerusalém'
      },
      {
        reference: 'Hb 1,1-6',
        title: 'Segunda Leitura',
        text: 'Muitas vezes e de modos diversos falou Deus, outrora, aos pais pelos profetas; agora, nestes dias que são os últimos, falou-nos por meio do Filho, a quem constituiu herdeiro de todas as coisas, e por meio de quem fez o universo. Ele, que é o resplendor da glória e a imagem do ser de Deus, e sustenta o universo com o poder da sua palavra, depois de ter realizado a purificação dos pecados, sentou-se à direita da Majestade nas alturas, tornando-se tanto superior aos anjos quanto o nome que recebeu por herança supera o deles. Com efeito, a qual dos anjos disse jamais: "Tu és meu Filho, eu hoje te gerei"? E ainda: "Eu serei para ele um pai, e ele será para mim um filho"? E quando introduz o Primogênito no mundo, diz: "Adorem-no todos os anjos de Deus".',
        type: 'second',
        source: 'Hebreus',
        translation: 'Bíblia de Jerusalém'
      },
      {
        reference: 'Jo 1,1-18',
        title: 'Evangelho',
        text: 'No princípio era o Verbo, e o Verbo estava junto de Deus, e o Verbo era Deus. Ele estava no princípio junto de Deus. Tudo foi feito por meio dele, e sem ele nada foi feito. Nele havia vida, e a vida era a luz dos homens. A luz brilha nas trevas, e as trevas não a venceram. Houve um homem enviado por Deus; seu nome era João. Ele veio como testemunha, para dar testemunho da luz, a fim de que todos cressem por meio dele. Ele não era a luz, mas veio para dar testemunho da luz. O Verbo era a luz verdadeira que, vindo ao mundo, ilumina todo homem. Estava no mundo, e o mundo foi feito por meio dele, mas o mundo não o reconheceu. Veio para o que era seu, mas os seus não o receberam. Mas, a todos que o receberam, aos que creem no seu nome, deu-lhes o poder de se tornarem filhos de Deus. Estes não nasceram do sangue, nem da vontade da carne, nem da vontade do homem, mas de Deus. E o Verbo se fez carne e habitou entre nós. E nós vimos a sua glória, glória que ele tem junto do Pai como Filho único, cheio de graça e de verdade. João dá testemunho dele, clamando: "Este é aquele de quem eu disse: o que vem depois de mim passou à minha frente, porque existia antes de mim". Todos nós recebemos da sua plenitude graça sobre graça. Porque a Lei foi dada por meio de Moisés; a graça e a verdade vieram por Jesus Cristo. Ninguém jamais viu a Deus: o Filho único, que está voltado para o seio do Pai, este o deu a conhecer.',
        type: 'gospel',
        source: 'João',
        translation: 'Bíblia de Jerusalém'
      }
    ],
    notes: 'No Natal celebramos o nascimento de Jesus Cristo, o Salvador do mundo.'
  },

  // Quinta-feira da 22ª Semana - 2024 (data atual)
  '2024-09-05': {
    date: '2024-09-05',
    liturgicalDate: 'Quinta-feira da 22ª Semana do Tempo Comum',
    season: 'Tempo Comum',
    celebration: 'Dia de Semana',
    color: 'verde',
    readings: [
      {
        reference: '1Cor 2,1-5',
        title: 'Primeira Leitura',
        text: 'Eu, irmãos, quando fui ter convosco para vos anunciar o mistério de Deus, não fui com sublimidade de palavra ou de sabedoria. Pois não quis saber de coisa alguma no meio de vós, a não ser de Jesus Cristo, e Jesus Cristo crucificado. Eu estive junto de vós com fraqueza, temor e tremor. A minha palavra e a minha pregação não consistiram em discursos persuasivos de sabedoria, mas em demonstração do Espírito e do poder, para que a vossa fé não se apoiasse na sabedoria dos homens, mas no poder de Deus.',
        type: 'first',
        source: '1 Coríntios',
        translation: 'Bíblia de Jerusalém'
      },
      {
        reference: 'Sl 118(119),97.98.99.100.101.102 (R. 97a)',
        title: 'Salmo Responsorial',
        text: 'R. Como amo a vossa lei, Senhor!\n\nComo amo a vossa lei, ó Senhor! Medito nela o dia inteiro.\n\nVossa ordem me torna mais sábio que meus inimigos, porque ela me pertence para sempre.\n\nTenho mais discernimento que todos os meus mestres, porque medito em vossos preceitos.\n\nTenho mais inteligência que os anciãos, porque observo vossas ordens.\n\nAfasto meus pés de todo caminho mau, para observar vossa palavra.\n\nNão me afasto de vossos juízos, porque vós me ensinais vossa lei.',
        type: 'psalm',
        source: 'Salmo 119',
        translation: 'Bíblia de Jerusalém'
      },
      {
        reference: 'Lc 4,16-30',
        title: 'Evangelho',
        text: 'Jesus veio a Nazaré, onde tinha sido criado. Conforme seu costume, entrou na sinagoga no dia de sábado e levantou-se para fazer a leitura. Entregaram-lhe o livro do profeta Isaías. Desenrolando o livro, encontrou a passagem onde está escrito: "O Espírito do Senhor está sobre mim, porque ele me consagrou com a unção para anunciar a Boa Nova aos pobres; enviou-me para proclamar a libertação aos cativos e, aos cegos, a recuperação da vista; para libertar os oprimidos e proclamar um ano de graça do Senhor". Enrolando o livro, devolveu-o ao assistente e sentou-se. Na sinagoga, todos tinham os olhos fixos nele. Então começou a dizer-lhes: "Hoje se cumpriu esta passagem da Escritura que acabais de ouvir". Todos davam testemunho a favor dele e se admiravam das palavras cheias de graça que saíam da sua boca. Diziam: "Não é este o filho de José?" Ele lhes disse: "Certamente me direis este provérbio: Médico, cura-te a ti mesmo. Faze também aqui, em tua terra, tudo o que ouvimos dizer que fizeste em Cafarnaum". E acrescentou: "Em verdade vos digo: nenhum profeta é bem recebido em sua pátria. Em verdade vos digo: havia muitas viúvas em Israel no tempo de Elias, quando o céu se fechou por três anos e seis meses e houve uma grande fome em toda a terra; no entanto, Elias não foi enviado a nenhuma delas, mas sim a uma viúva de Sarepta, na região da Sidônia. Havia muitos leprosos em Israel no tempo do profeta Eliseu; no entanto, nenhum deles foi curado, mas sim Naamã, o sírio". Ao ouvirem estas palavras, todos na sinagoga ficaram furiosos. Levantaram-se e o expulsaram da cidade. Levaram-no até ao alto do monte sobre o qual a cidade estava construída, para o precipitar. Mas ele passou pelo meio deles e foi embora.',
        type: 'gospel',
        source: 'Lucas',
        translation: 'Bíblia de Jerusalém'
      }
    ],
    notes: 'Jesus é rejeitado em sua própria cidade, Nazaré, mostrando que a fé não depende de milagres, mas da abertura do coração.'
  },

  // Domingo da 22ª Semana - 2024
  '2024-09-01': {
    date: '2024-09-01',
    liturgicalDate: 'Domingo da 22ª Semana do Tempo Comum',
    season: 'Tempo Comum',
    celebration: 'Domingo',
    color: 'verde',
    readings: [
      {
        reference: 'Dt 4,1-2.6-8',
        title: 'Primeira Leitura',
        text: 'Moisés falou ao povo, dizendo: "Agora, Israel, escuta as leis e os decretos que eu vos ensino a cumprir, para que vivais e entreis na posse da terra que o Senhor, Deus de vossos pais, vos dá. Não acrescentareis nada à palavra que vos digo, nem tirareis nada dela, mas guardareis os mandamentos do Senhor, vosso Deus, tal como eu vo-los prescrevo. Guardai-os e ponde-os em prática, pois neles está vossa sabedoria e inteligência aos olhos dos povos, que, ouvindo todas essas leis, dirão: Que povo sábio e inteligente é esta grande nação! De fato, que grande nação há que tenha deuses tão próximos como o Senhor, nosso Deus, sempre que o invocamos? E que grande nação há que tenha leis e decretos tão justos como toda esta lei que hoje vos proponho?"',
        type: 'first',
        source: 'Deuteronômio',
        translation: 'Bíblia de Jerusalém'
      },
      {
        reference: 'Sl 14(15),2-3a.3bc-4ab.5 (R. 1a)',
        title: 'Salmo Responsorial',
        text: 'R. Senhor, quem habitará em vossa tenda?\n\nAquele que caminha sem pecado e pratica a justiça fielmente, que pensa a verdade no seu íntimo e não solta em calúnias sua língua.\n\nQue em nada prejudica o seu irmão nem cobre de insultos o seu próximo; que não dá valor algum ao homem reprovado, mas honra os que respeitam o Senhor.\n\nQue não empresta o seu dinheiro com usura nem aceita suborno contra o inocente. Jamais vacilará quem vive desta forma!',
        type: 'psalm',
        source: 'Salmo 15',
        translation: 'Bíblia de Jerusalém'
      },
      {
        reference: 'Tg 1,17-18.21b-22.27',
        title: 'Segunda Leitura',
        text: 'Caríssimos, todo dom precioso e toda dádiva perfeita vêm do alto, descem do Pai das luzes, em quem não há mudança nem sombra de variação. Por sua vontade, ele nos gerou pela palavra da verdade, para que sejamos como que as primícias de suas criaturas. Rejeitai, pois, toda impureza e todo vestígio de maldade, e acolhei com mansidão a palavra que foi plantada em vós e que pode salvar vossas almas. Sede praticantes da palavra e não apenas ouvintes, enganando-vos a vós mesmos. A religião pura e sem mancha diante de Deus, nosso Pai, é esta: visitar os órfãos e as viúvas em suas tribulações e não se deixar contaminar pelo mundo.',
        type: 'second',
        source: 'Tiago',
        translation: 'Bíblia de Jerusalém'
      },
      {
        reference: 'Mc 7,1-8.14-15.21-23',
        title: 'Evangelho',
        text: 'Os fariseus e alguns escribas vindos de Jerusalém reuniram-se em torno de Jesus. Eles viam que alguns dos seus discípulos comiam com as mãos impuras, isto é, sem as lavar. Com efeito, os fariseus e todos os judeus não comem sem lavar as mãos até o cotovelo, seguindo a tradição dos antigos. E, quando voltam da praça, não comem sem se lavar. E seguem muitas outras tradições que receberam para observar: a lavagem de copos, jarras e vasilhas de bronze. Os fariseus e os escribas perguntaram a Jesus: "Por que os teus discípulos não seguem a tradição dos antigos, mas comem com as mãos impuras?" Jesus respondeu: "Bem profetizou Isaías a respeito de vós, hipócritas, como está escrito: Este povo me honra com os lábios, mas seu coração está longe de mim. Em vão me prestam culto, pois as doutrinas que ensinam são preceitos humanos. Vós abandonais o mandamento de Deus para seguir a tradição dos homens". E Jesus chamou a multidão para perto de si e disse: "Escutai-me todos e compreendei. Nada que entra de fora no homem pode torná-lo impuro. O que torna o homem impuro é o que sai de dentro dele". Do interior do homem, do seu coração, é que saem as más intenções: imoralidades, roubos, assassinatos, adultérios, ambições desmedidas, maldades, fraudes, devassidão, inveja, difamação, orgulho, insensatez. Todas essas coisas más saem de dentro e são elas que tornam o homem impuro.',
        type: 'gospel',
        source: 'Marcos',
        translation: 'Bíblia de Jerusalém'
      }
    ],
    notes: 'Jesus ensina que a verdadeira pureza vem do coração, não de rituais externos.'
  },

  // Segunda-feira - 2025-09-01
  '2025-09-01': {
    date: '2025-09-01',
    liturgicalDate: 'Segunda-feira da 22ª Semana do Tempo Comum',
    season: 'Tempo Comum',
    celebration: 'Dia de Semana',
    color: 'verde',
    readings: [
      {
        reference: '1Ts 4,13-18',
        title: 'Primeira Leitura',
        text: 'Irmãos, não queremos que ignoreis o que se refere aos mortos, para que não vos entristeçais como os outros que não têm esperança. Se cremos que Jesus morreu e ressuscitou, assim também Deus, mediante Jesus, há de trazer consigo os que morreram. Com efeito, vos dizemos isto pela palavra do Senhor: nós, os vivos, os que ficarmos até a vinda do Senhor, não precederemos os mortos. Porque o próprio Senhor, ao sinal dado, à voz do arcanjo e ao som da trombeta de Deus, descerá do céu, e os mortos em Cristo ressuscitarão primeiro. Depois nós, os vivos, os que ficarmos, seremos arrebatados juntamente com eles nas nuvens, ao encontro do Senhor nos ares. E assim estaremos sempre com o Senhor. Consolai-vos, pois, uns aos outros com estas palavras.',
        type: 'first',
        source: '1 Tessalonicenses',
        translation: 'Bíblia de Jerusalém'
      },
      {
        reference: 'Sl 95(96),1.3.4-5.11-12.13 (R. 13b)',
        title: 'Salmo Responsorial',
        text: 'R. O Senhor vem para julgar a terra.\n\nCantai ao Senhor Deus um canto novo, cantai ao Senhor Deus, ó terra inteira!\n\nAnunciai às nações sua glória, a todos os povos seus prodígios!\n\nPois o Senhor é grande e muito digno de louvor, mais temível que todos os deuses. Os deuses dos povos são apenas ídolos, mas o Senhor fez os céus.\n\nAlegrem-se os céus e exulte a terra, retumbe o mar e o que ele contém! Exultem os campos e tudo o que neles há, regozijem-se todas as árvores da floresta!\n\nDiante do Senhor que vem, que vem para julgar a terra. Julgará o mundo com justiça e os povos com fidelidade.',
        type: 'psalm',
        source: 'Salmo 96',
        translation: 'Bíblia de Jerusalém'
      },
      {
        reference: 'Lc 4,16-30',
        title: 'Evangelho',
        text: 'Jesus veio a Nazaré, onde tinha sido criado. Conforme seu costume, entrou na sinagoga no dia de sábado e levantou-se para fazer a leitura. Entregaram-lhe o livro do profeta Isaías. Desenrolando o livro, encontrou a passagem onde está escrito: "O Espírito do Senhor está sobre mim, porque ele me consagrou com a unção para anunciar a Boa Nova aos pobres; enviou-me para proclamar a libertação aos cativos e, aos cegos, a recuperação da vista; para libertar os oprimidos e proclamar um ano de graça do Senhor". Enrolando o livro, devolveu-o ao assistente e sentou-se. Na sinagoga, todos tinham os olhos fixos nele. Então começou a dizer-lhes: "Hoje se cumpriu esta passagem da Escritura que acabais de ouvir". Todos davam testemunho a favor dele e se admiravam das palavras cheias de graça que saíam da sua boca. Diziam: "Não é este o filho de José?" Ele lhes disse: "Certamente me direis este provérbio: Médico, cura-te a ti mesmo. Faze também aqui, em tua terra, tudo o que ouvimos dizer que fizeste em Cafarnaum". E acrescentou: "Em verdade vos digo: nenhum profeta é bem recebido em sua pátria. Em verdade vos digo: havia muitas viúvas em Israel no tempo de Elias, quando o céu se fechou por três anos e seis meses e houve uma grande fome em toda a terra; no entanto, Elias não foi enviado a nenhuma delas, mas sim a uma viúva de Sarepta, na região da Sidônia. Havia muitos leprosos em Israel no tempo do profeta Eliseu; no entanto, nenhum deles foi curado, mas sim Naamã, o sírio". Ao ouvirem estas palavras, todos na sinagoga ficaram furiosos. Levantaram-se e o expulsaram da cidade. Levaram-no até ao alto do monte sobre o qual a cidade estava construída, para o precipitar. Mas ele passou pelo meio deles e foi embora.',
        type: 'gospel',
        source: 'Lucas',
        translation: 'Bíblia de Jerusalém'
      }
    ],
    notes: 'Jesus é rejeitado em sua própria cidade, Nazaré, mostrando que a fé não depende de milagres, mas da abertura do coração.'
  },

  // Terça-feira - 2025-09-02
  '2025-09-02': {
    date: '2025-09-02',
    liturgicalDate: 'Terça-feira da 22ª Semana do Tempo Comum',
    season: 'Tempo Comum',
    celebration: 'Dia de Semana',
    color: 'verde',
    readings: [
      {
        reference: '1Ts 5,1-6.9-11',
        title: 'Primeira Leitura',
        text: 'Irmãos, quanto aos tempos e momentos, não precisais que vos escreva, pois vós mesmos sabeis perfeitamente que o dia do Senhor virá como um ladrão de noite. Quando disserem: "Paz e segurança!", então de repente lhes sobrevirá a ruína, como as dores de parto à mulher grávida, e não escaparão. Mas vós, irmãos, não estais nas trevas, para que esse dia vos surpreenda como um ladrão. Todos vós sois filhos da luz e filhos do dia. Não somos da noite nem das trevas. Portanto, não durmamos como os outros, mas vigiemos e sejamos sóbrios. Porque Deus não nos destinou para a ira, mas para alcançar a salvação por nosso Senhor Jesus Cristo, que morreu por nós, para que, quer vigiemos quer durmamos, vivamos juntamente com ele. Por isso, consolai-vos uns aos outros e edificai-vos reciprocamente, como já o fazeis.',
        type: 'first',
        source: '1 Tessalonicenses',
        translation: 'Bíblia de Jerusalém'
      },
      {
        reference: 'Sl 26(27),1.4.13-14 (R. 13)',
        title: 'Salmo Responsorial',
        text: 'R. Espero ver a bondade do Senhor na terra dos vivos.\n\nO Senhor é minha luz e minha salvação, de quem terei medo? O Senhor é a fortaleza da minha vida, de quem terei pavor?\n\nUma coisa peço ao Senhor, e a busco: habitar na casa do Senhor todos os dias da minha vida, para contemplar a beleza do Senhor e visitar o seu templo.\n\nEspero ver a bondade do Senhor na terra dos vivos. Espera no Senhor, sê forte, coragem! Espera no Senhor!',
        type: 'psalm',
        source: 'Salmo 27',
        translation: 'Bíblia de Jerusalém'
      },
      {
        reference: 'Lc 4,31-37',
        title: 'Evangelho',
        text: 'Saindo da sinagoga, Jesus entrou na casa de Simão. A sogra de Simão estava com febre alta, e pediram a Jesus que fizesse algo por ela. Inclinando-se sobre ela, Jesus repreendeu a febre, e ela desapareceu. Imediatamente ela se levantou e começou a servi-los. Ao pôr do sol, todos os que tinham doentes com várias enfermidades os levaram a Jesus. Ele impunha as mãos sobre cada um deles e os curava. De muitos saíam também demônios, gritando: "Tu és o Filho de Deus!" Mas Jesus os repreendia e não os deixava falar, porque sabiam que ele era o Cristo. Ao amanhecer, Jesus saiu e foi para um lugar deserto. As multidões o procuravam e, quando o encontraram, queriam retê-lo para que não partisse. Mas ele lhes disse: "É necessário que eu anuncie a Boa Nova do Reino de Deus também às outras cidades, pois para isso é que fui enviado". E pregava nas sinagogas da Judeia.',
        type: 'gospel',
        source: 'Lucas',
        translation: 'Bíblia de Jerusalém'
      }
    ],
    notes: 'Jesus demonstra sua autoridade sobre os demônios, mostrando que o Reino de Deus está próximo.'
  },

  // Quarta-feira - 2025-09-03
  '2025-09-03': {
    date: '2025-09-03',
    liturgicalDate: 'Quarta-feira da 22ª Semana do Tempo Comum',
    season: 'Tempo Comum',
    celebration: 'Dia de Semana',
    color: 'verde',
    readings: [
      {
        reference: 'Cl 1,1-8',
        title: 'Primeira Leitura',
        text: 'Paulo, apóstolo de Cristo Jesus por vontade de Deus, e o irmão Timóteo, aos santos e fiéis irmãos em Cristo que estão em Colossas: graça a vós e paz da parte de Deus, nosso Pai! Damos graças a Deus, Pai de nosso Senhor Jesus Cristo, sempre que rezamos por vós, porque ouvimos falar da vossa fé em Cristo Jesus e do amor que tendes para com todos os santos, por causa da esperança que vos está reservada nos céus. Dela ouvistes falar pela palavra da verdade, o Evangelho que chegou até vós, como também em todo o mundo ele frutifica e cresce, tal como acontece entre vós, desde o dia em que ouvistes e conhecestes a graça de Deus na verdade. Foi assim que aprendestes de Epafras, nosso querido companheiro de serviço. Ele é para vós um fiel ministro de Cristo, e foi ele quem nos informou do vosso amor no Espírito.',
        type: 'first',
        source: 'Colossenses',
        translation: 'Bíblia de Jerusalém'
      },
      {
        reference: 'Sl 51(52),10-11 (R. 10b)',
        title: 'Salmo Responsorial',
        text: 'R. Espero no nome do Senhor.\n\nEu, porém, como oliveira verdejante na casa de Deus, confio no amor de Deus para sempre e eternamente.\n\nVou louvar-vos para sempre pelo que fizestes, e esperar no vosso nome, porque é bom, na presença dos vossos fiéis.',
        type: 'psalm',
        source: 'Salmo 52',
        translation: 'Bíblia de Jerusalém'
      },
      {
        reference: 'Lc 4,38-44',
        title: 'Evangelho',
        text: 'Saindo da sinagoga, Jesus entrou na casa de Simão. A sogra de Simão estava com febre alta, e pediram a Jesus que fizesse algo por ela. Inclinando-se sobre ela, Jesus repreendeu a febre, e ela desapareceu. Imediatamente ela se levantou e começou a servi-los. Ao pôr do sol, todos os que tinham doentes com várias enfermidades os levaram a Jesus. Ele impunha as mãos sobre cada um deles e os curava. De muitos saíam também demônios, gritando: "Tu és o Filho de Deus!" Mas Jesus os repreendia e não os deixava falar, porque sabiam que ele era o Cristo. Ao amanhecer, Jesus saiu e foi para um lugar deserto. As multidões o procuravam e, quando o encontraram, queriam retê-lo para que não partisse. Mas ele lhes disse: "É necessário que eu anuncie a Boa Nova do Reino de Deus também às outras cidades, pois para isso é que fui enviado". E pregava nas sinagogas da Judeia.',
        type: 'gospel',
        source: 'Lucas',
        translation: 'Bíblia de Jerusalém'
      }
    ],
    notes: 'Jesus cura a sogra de Pedro e muitos outros doentes, mostrando sua compaixão e poder de cura.'
  },

  // Quinta-feira - 2025-09-04 (CORRIGIDO CONFORME CNBB)
  '2025-09-04': {
    date: '2025-09-04',
    liturgicalDate: 'Quinta-feira da 22ª Semana do Tempo Comum',
    season: 'Tempo Comum',
    celebration: '22ª Semana do Tempo Comum, Ano Ímpar (I)',
    color: 'verde',
    readings: [
      {
        reference: 'Cl 1,9-14',
        title: 'Primeira Leitura',
        text: `Leitura da Carta de São Paulo aos Colossenses 1,9-14

Irmãos,
9 desde que recebemos essas notícias,
não deixamos de rezar insistentemente por vós,
para que chegueis a conhecer plenamente 
a vontade de Deus,
com toda a sabedoria
e com o discernimento da luz do Espírito.
10 Pois deveis levar uma vida digna do Senhor,
para lhe serdes agradáveis em tudo.
Deveis produzir frutos em toda boa obra
e crescer no conhecimento de Deus,
11 animados de muita força, pelo poder de sua glória,
de muita paciência e constância.
12 Com alegria dai graças ao Pai,
que vos tornou capazes de participar da luz,
que é a herança dos santos.
13 Ele nos libertou do poder das trevas
e nos recebeu no reino de seu Filho amado,
14 por quem temos a redenção, o perdão dos pecados.
Palavra do Senhor.`,
        type: 'first',
        source: 'Colossenses',
        translation: 'CNBB'
      },
      {
        reference: 'Sl 97(98),2-3ab.3cd-4.5-6 (R. 2a)',
        title: 'Salmo Responsorial',
        text: `R. O Senhor fez conhecer seu poder salvador,
    perante as nações.

2 O Senhor fez conhecer a salvação, *
e às nações, sua justiça;
3a recordou o seu amor sempre fiel *
b pela casa de Israel. R.

 c Os confins do universo contemplaram *
 d a salvação do nosso Deus.
4 Aclamai o Senhor Deus, ó terra inteira, *
alegrai-vos e exultai! R.

5 Cantai salmos ao Senhor ao som da harpa *
e da cítara suave!
6 Aclamai, com os clarins e as trombetas, *
ao Senhor, o nosso Rei! R.`,
        type: 'psalm',
        source: 'Salmo 98',
        translation: 'CNBB'
      },
      {
        reference: 'Lc 5,1-11',
        title: 'Evangelho',
        text: `Proclamação do Evangelho de Jesus Cristo segundo Lucas 5,1-11

Naquele tempo,
1 Jesus estava na margem do lago de Genesaré,
e a multidão apertava-se ao seu redor
para ouvir a palavra de Deus.
2 Jesus viu duas barcas paradas na margem do lago.
Os pescadores haviam desembarcado e lavavam as redes.
3 Subindo numa das barcas, que era de Simão,
pediu que se afastasse um pouco da margem.
Depois sentou-se e, da barca, 
ensinava as multidões.
4 Quando acabou de falar, disse a Simão:
"Avança para águas mais profundas,
e lançai vossas redes para a pesca".
5 Simão respondeu:
"Mestre, nós trabalhamos a noite inteira
e nada pescamos.
Mas, em atenção à tua palavra, 
vou lançar as redes".
6 Assim fizeram, e apanharam tamanha quantidade de peixes
que as redes se rompiam.
7 Então fizeram sinal aos companheiros da outra barca,
para que viessem ajudá-los.
Eles vieram, e encheram as duas barcas,
a ponto de quase afundarem.
8 Ao ver aquilo, 
Simão Pedro atirou-se aos pés de Jesus, dizendo: 
"Senhor, afasta-te de mim,
porque sou um pecador!"
9 É que o espanto se apoderara de Simão
e de todos os seus companheiros,
por causa da pesca que acabavam de fazer.
10 Tiago e João, filhos de Zebedeu, que eram sócios de Simão, 
também ficaram espantados.
Jesus, porém, disse a Simão:
"Não tenhas medo!
De hoje em diante tu serás pescador de homens".
11 Então levaram as barcas para a margem,
deixaram tudo e seguiram a Jesus.
Palavra da Salvação.`,
        type: 'gospel',
        source: 'Lucas',
        translation: 'CNBB'
      }
    ],
    notes: 'Jesus chama os primeiros discípulos, mostrando que a missão de pescar homens é mais importante que pescar peixes.'
  }
};

export function hasCompleteReadings(date: string): boolean {
  return date in completeReadingsDatabase;
}

export function getCompleteReadingsFromDatabase(date: string): CompleteDailyReadings | null {
  return completeReadingsDatabase[date] || null;
}

export function getAllCompleteReadings(): Record<string, CompleteDailyReadings> {
  return completeReadingsDatabase;
}

// Função para buscar leituras por período
export function getCompleteReadingsByPeriod(startDate: string, endDate: string): CompleteDailyReadings[] {
  const readings: CompleteDailyReadings[] = [];
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  for (const [date, reading] of Object.entries(completeReadingsDatabase)) {
    const readingDate = new Date(date);
    if (readingDate >= start && readingDate <= end) {
      readings.push(reading);
    }
  }
  
  return readings.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

// Função para buscar leituras por tipo
export function getCompleteReadingsByType(type: 'first' | 'psalm' | 'second' | 'gospel'): CompleteReading[] {
  const readings: CompleteReading[] = [];
  
  for (const dailyReading of Object.values(completeReadingsDatabase)) {
    const reading = dailyReading.readings.find(r => r.type === type);
    if (reading) {
      readings.push(reading);
    }
  }
  
  return readings;
}
