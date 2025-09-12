// DADOS REAIS DA CNBB - SETEMBRO 2025
// Baseado no calendário oficial da CNBB

export interface CNBBReading {
  reference: string;
  title: string;
  text: string;
  type: 'first' | 'psalm' | 'second' | 'gospel' | 'antiphon';
  source: string;
  translation: string;
}

export interface CNBBDailyReadings {
  date: string;
  liturgicalDate: string;
  season: string;
  celebration: string;
  color: string;
  readings: CNBBReading[];
  saint?: string;
  memorial?: string;
  notes?: string;
}

// DADOS REAIS DA CNBB PARA SETEMBRO 2025
export const cnbbRealData: Record<string, CNBBDailyReadings> = {
  // DOMINGO, 7 DE SETEMBRO DE 2025 - 23° DOMINGO DO TEMPO COMUM, ANO C
  '2025-09-07': {
    date: '2025-09-07',
    liturgicalDate: 'Domingo, 7 de Setembro de 2025',
    season: 'Tempo Comum',
    celebration: '23° Domingo do Tempo Comum, Ano C',
    color: 'verde',
    readings: [
      {
        reference: 'Sb 9,13-18',
        title: 'Primeira Leitura',
        text: 'Leitura do Livro da Sabedoria 9,13-18\n\nQual é o homem que pode conhecer os desígnios de Deus? Ou quem pode imaginar o desígnio do Senhor? Os pensamentos dos mortais são tímidos e incertas as nossas reflexões, porque o corpo corruptível torna pesada a alma e a tenda de argila oprime o espírito que pensa. Mal podemos conjecturar o que está sobre a terra, e com dificuldade descobrimos o que temos à mão. Quem, então, investigou o que está nos céus? Quem conheceu teus desígnios, se tu não lhe deste a sabedoria e do alto não lhe enviaste teu santo espírito? Assim foram endireitados os caminhos dos que estão sobre a terra, e os homens aprenderam o que te agrada e foram salvos pela sabedoria. Palavra do Senhor.',
        type: 'first',
        source: 'Sabedoria',
        translation: 'CNBB'
      },
      {
        reference: 'Sl 89(90),3-4.5-6.12-13.14.17 (R. 1)',
        title: 'Salmo Responsorial',
        text: 'R. Senhor, vós fostes sempre nosso refúgio!\n\n3 Vós fazeis voltar ao pó o homem, *\ndizendo: "Voltai, filhos de Adão!"\n4 Mil anos para vós são como ontem, *\nque passou, como uma vigília da noite. R.\n\n5 Vós os arrebatais como um sonho, *\ncomo a erva que brota pela manhã:\n6 pela manhã ela floresce e brota, *\nmas à tarde ela murcha e seca. R.\n\n12 Ensinai-nos a contar os nossos dias, *\ne dai ao nosso coração sabedoria!\n13 Voltai, Senhor! Até quando tardareis? *\nTende piedade e compaixão de vossos servos! R.\n\n14 Saciai-nos pela manhã com vosso amor, *\ne exultaremos de alegria todo o dia!\n17 Desça sobre nós a graça do Senhor nosso Deus! *\nConfirmai em nossas mãos a obra de nossas mãos, *\nSim, a obra de nossas mãos confirmai! R.',
        type: 'psalm',
        source: 'Salmo 90',
        translation: 'CNBB'
      },
      {
        reference: 'Fm 9b-10.12-17',
        title: 'Segunda Leitura',
        text: 'Leitura da Carta de São Paulo a Filemon 9b-10.12-17\n\nEu, Paulo, já velho e agora também prisioneiro de Cristo Jesus, faço-te um pedido em favor de Onésimo, meu filho, que gerei na prisão. Eu o envio de volta para ti. Recebe-o como se fosse o meu próprio coração. Eu gostaria de conservá-lo comigo, para que ele me servisse em teu lugar, enquanto estou preso pelo Evangelho. Mas não quis fazer nada sem teu consentimento, para que tua bondade não fosse forçada, mas espontânea. Talvez ele tenha se separado de ti por um tempo, para que tu o recebesses para sempre, não mais como escravo, mas muito mais que escravo, como irmão caríssimo, especialmente para mim, e muito mais para ti, tanto como homem quanto como cristão. Palavra do Senhor.',
        type: 'second',
        source: 'Filemon',
        translation: 'CNBB'
      },
      {
        reference: 'Lc 14,25-33',
        title: 'Evangelho',
        text: 'Proclamação do Evangelho de Jesus Cristo segundo Lucas 14,25-33\n\nNaquele tempo, grandes multidões acompanhavam Jesus. Voltando-se, ele lhes disse: "Se alguém vem a mim, mas não se desapega de seu pai e sua mãe, sua mulher e seus filhos, seus irmãos e suas irmãs, e até da sua própria vida, não pode ser meu discípulo. Quem não carrega sua cruz e não caminha atrás de mim, não pode ser meu discípulo. Com efeito, qual de vós, querendo construir uma torre, não se senta primeiro e calcula os gastos, para ver se tem o suficiente para terminá-la? Caso contrário, ele colocará o alicerce e não conseguirá acabá-la. E todos os que virem isso começarão a caçoar dele, dizendo: \'Este homem começou a construir e não conseguiu terminar!\' Ou ainda: Qual o rei que, ao sair para guerrear com outro, não se senta primeiro e examina se com dez mil homens pode enfrentar o outro que marcha contra ele com vinte mil? Se ele vê que não pode, envia mensageiros para negociar as condições de paz, enquanto o outro rei ainda está longe. Do mesmo modo, quem de vós não renuncia a tudo o que tem não pode ser meu discípulo". Palavra da Salvação.',
        type: 'gospel',
        source: 'Lucas',
        translation: 'CNBB'
      }
    ],
    notes: '23° Domingo do Tempo Comum, Ano C - Dados reais da CNBB'
  },

  // SEGUNDA-FEIRA, 8 DE SETEMBRO DE 2025 - NATIVIDADE DA BEM-AVENTURADA VIRGEM MARIA
  '2025-09-08': {
    date: '2025-09-08',
    liturgicalDate: 'Segunda-feira, 8 de Setembro de 2025',
    season: 'Tempo Comum',
    celebration: 'Natividade da Bem-aventurada Virgem Maria, Festa, Ano C',
    color: 'branco',
    readings: [
      {
        reference: 'Mq 5,1-4a',
        title: 'Primeira Leitura',
        text: 'Leitura da Profecia de Miquéias 5,1-4a\n\nAssim diz o Senhor: 1 "Tu, Belém de Éfrata, pequenina entre os mil povoados de Judá, de ti há de sair aquele que dominará em Israel; sua origem vem de tempos remotos, desde os dias da eternidade. 2 Deus deixará seu povo ao abandono, até ao tempo em que uma mãe der à luz; e o resto de seus irmãos se voltará para os filhos de Israel. 3 Ele não recuará, apascentará com a força do Senhor e com a majestade do nome do Senhor seu Deus; os homens viverão em paz, pois ele agora estenderá o poder até aos confins da terra, 4a e ele mesmo será a Paz". Palavra do Senhor.',
        type: 'first',
        source: 'Miquéias',
        translation: 'CNBB'
      },
      {
        reference: 'Sl 70(71),6;Sl 12(13),6 (R. Is 61,10)',
        title: 'Salmo Responsorial',
        text: 'R. Exulto de alegria no Senhor!\n\n6 Desde o seio materno sois meu apoio, *\nsois minha força desde o ventre de minha mãe!\n6 Confio no Senhor, *\ne minha alma exulta de alegria! R.',
        type: 'psalm',
        source: 'Salmo 70/12',
        translation: 'CNBB'
      },
      {
        reference: 'Mt 1,1-16.18-23',
        title: 'Evangelho',
        text: 'Proclamação do Evangelho de Jesus Cristo segundo Mateus 1,1-16.18-23\n\nLivro da origem de Jesus Cristo, filho de Davi, filho de Abraão. Abraão gerou Isaac; Isaac gerou Jacó; Jacó gerou Judá e seus irmãos; Judá gerou Farés e Zara de Tamar; Farés gerou Esrom; Esrom gerou Arão; Arão gerou Aminadab; Aminadab gerou Naasson; Naasson gerou Salmon; Salmon gerou Booz de Raab; Booz gerou Obed de Rute; Obed gerou Jessé; Jessé gerou o rei Davi. Davi gerou Salomão da que fora mulher de Urias; Salomão gerou Roboão; Roboão gerou Abias; Abias gerou Asa; Asa gerou Josafá; Josafá gerou Jorão; Jorão gerou Ozias; Ozias gerou Joatão; Joatão gerou Acaz; Acaz gerou Ezequias; Ezequias gerou Manassés; Manassés gerou Amon; Amon gerou Josias; Josias gerou Jeconias e seus irmãos, no tempo do exílio na Babilônia. Depois do exílio na Babilônia, Jeconias gerou Salatiel; Salatiel gerou Zorobabel; Zorobabel gerou Abiud; Abiud gerou Eliaquim; Eliaquim gerou Azor; Azor gerou Sadoc; Sadoc gerou Aquim; Aquim gerou Eliud; Eliud gerou Eleazar; Eleazar gerou Matã; Matã gerou Jacó; Jacó gerou José, esposo de Maria, da qual nasceu Jesus, que é chamado Cristo. 18 A origem de Jesus Cristo foi assim: Maria, sua mãe, estava prometida em casamento a José, e, antes de viverem juntos, ela ficou grávida pela ação do Espírito Santo. José, seu esposo, sendo justo e não querendo denunciá-la publicamente, pensou em despedi-la secretamente. Enquanto assim pensava, eis que o anjo do Senhor apareceu-lhe em sonho e lhe disse: "José, filho de Davi, não tenhas medo de receber Maria como tua esposa, pois o que nela foi gerado é obra do Espírito Santo. Ela dará à luz um filho, e tu lhe porás o nome de Jesus, pois ele salvará o seu povo dos seus pecados". Tudo isso aconteceu para se cumprir o que o Senhor havia dito pelo profeta: "Eis que a virgem conceberá e dará à luz um filho. Ele será chamado pelo nome de Emanuel, que significa: Deus está conosco". Palavra da Salvação.',
        type: 'gospel',
        source: 'Mateus',
        translation: 'CNBB'
      }
    ],
    notes: 'Natividade da Bem-aventurada Virgem Maria, Festa - Dados reais da CNBB'
  }
};

export function getCNBBRealData(date: string): CNBBDailyReadings | null {
  return cnbbRealData[date] || null;
}
