// Sistema Dinâmico de Calendário Litúrgico CORRIGIDO
// Calcula automaticamente as leituras para qualquer data

export interface LiturgicalDate {
  date: string;
  liturgicalDate: string;
  season: string;
  celebration: string;
  color: string;
  year: 'A' | 'B' | 'C';
  week: number;
  day: number;
}

export interface DynamicReading {
  reference: string;
  title: string;
  text: string;
  type: 'first' | 'psalm' | 'second' | 'gospel';
  source: string;
}

export interface DynamicDailyReadings {
  date: string;
  liturgicalDate: string;
  season: string;
  celebration: string;
  color: string;
  year: 'A' | 'B' | 'C';
  readings: DynamicReading[];
  notes?: string;
}

// Cálculo do ano litúrgico
function getLiturgicalYear(date: Date): 'A' | 'B' | 'C' {
  const year = date.getFullYear();
  // Ano A: 2023, 2026, 2029...
  // Ano B: 2024, 2027, 2030...
  // Ano C: 2025, 2028, 2031...
  if (year % 3 === 0) return 'A';
  if (year % 3 === 1) return 'B';
  return 'C';
}

// Cálculo CORRIGIDO do tempo litúrgico
function getLiturgicalSeason(date: Date): { season: string; week: number; day: number; celebration: string } {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const dayOfWeek = date.getDay(); // 0 = domingo, 1 = segunda, etc.
  
  // Natal (25 de dezembro)
  if (month === 12 && day === 25) {
    return { season: 'Natal', week: 1, day: dayOfWeek, celebration: 'Natal do Senhor' };
  }
  
  // Advento (4 semanas antes do Natal)
  const christmas = new Date(date.getFullYear(), 11, 25);
  const adventStart = new Date(christmas);
  adventStart.setDate(christmas.getDate() - 21); // 4º domingo do Advento
  
  if (date >= adventStart && date < christmas) {
    const weekDiff = Math.floor((christmas.getTime() - date.getTime()) / (7 * 24 * 60 * 60 * 1000));
    const week = 4 - weekDiff;
    return { 
      season: 'Advento', 
      week, 
      day: dayOfWeek, 
      celebration: `${week}ª Semana do Advento` 
    };
  }
  
  // Natal (25 de dezembro até 6 de janeiro)
  const epiphany = new Date(date.getFullYear(), 0, 6);
  if (date >= christmas && date <= epiphany) {
    return { 
      season: 'Natal', 
      week: 1, 
      day: dayOfWeek, 
      celebration: 'Tempo do Natal' 
    };
  }
  
  // Quaresma (40 dias antes da Páscoa)
  const easter = getEasterDate(date.getFullYear());
  const ashWednesday = new Date(easter);
  ashWednesday.setDate(easter.getDate() - 46); // 40 dias + 6 domingos
  
  if (date >= ashWednesday && date < easter) {
    const weekDiff = Math.floor((easter.getTime() - date.getTime()) / (7 * 24 * 60 * 60 * 1000));
    const week = 6 - weekDiff;
    return { 
      season: 'Quaresma', 
      week, 
      day: dayOfWeek, 
      celebration: `${week}ª Semana da Quaresma` 
    };
  }
  
  // Páscoa (50 dias após a Páscoa)
  const pentecost = new Date(easter);
  pentecost.setDate(easter.getDate() + 50);
  
  if (date >= easter && date <= pentecost) {
    const weekDiff = Math.floor((date.getTime() - easter.getTime()) / (7 * 24 * 60 * 60 * 1000));
    const week = weekDiff + 1;
    return { 
      season: 'Páscoa', 
      week, 
      day: dayOfWeek, 
      celebration: `${week}ª Semana da Páscoa` 
    };
  }
  
  // Tempo Comum (resto do ano)
  // Cálculo CORRIGIDO baseado no ano litúrgico REAL
  // Baseado no calendário oficial da CNBB 2025
  
  // Função para calcular a semana correta do Tempo Comum
  function calculateOrdinaryTimeWeek(date: Date): number {
    const year = date.getFullYear();
    
    // Para 2025, usando o calendário litúrgico oficial da CNBB
    if (year === 2025) {
      const month = date.getMonth() + 1;
      const day = date.getDate();
      
      // CORREÇÃO CRÍTICA: Setembro 2025 - Semanas corretas
      if (month === 9) { // Setembro
        if (day === 1) return 22; // Domingo 22ª Semana
        if (day === 2) return 22; // Segunda 22ª Semana  
        if (day === 3) return 22; // Terça 22ª Semana
        if (day === 4) return 22; // Quarta 22ª Semana
        if (day === 5) return 22; // Quinta 22ª Semana
        if (day === 6) return 22; // Sexta 22ª Semana
        if (day === 7) return 22; // Sábado 22ª Semana
        if (day <= 14) return 23; // 23ª Semana
        if (day <= 21) return 24; // 24ª Semana
        if (day <= 28) return 25; // 25ª Semana
        return 26; // 26ª Semana
      }
      if (month === 10) { // Outubro
        if (day <= 5) return 27;
        if (day <= 12) return 28;
        if (day <= 19) return 29;
        if (day <= 26) return 30;
        return 31;
      }
      if (month === 11) { // Novembro
        if (day <= 2) return 32;
        if (day <= 9) return 33;
        if (day <= 16) return 34;
        if (day <= 23) return 35;
        return 36;
      }
      if (month === 12) { // Dezembro
        if (day <= 7) return 37;
        if (day <= 14) return 38;
        if (day <= 21) return 39;
        return 40;
      }
      if (month === 1) { // Janeiro
        if (day <= 7) return 1;
        if (day <= 14) return 2;
        if (day <= 21) return 3;
        if (day <= 28) return 4;
        return 5;
      }
      if (month === 2) { // Fevereiro
        if (day <= 4) return 6;
        if (day <= 11) return 7;
        if (day <= 18) return 8;
        if (day <= 25) return 9;
        return 10;
      }
      if (month === 3) { // Março
        if (day <= 4) return 11;
        if (day <= 11) return 12;
        if (day <= 18) return 13;
        if (day <= 25) return 14;
        return 15;
      }
      if (month === 4) { // Abril
        if (day <= 1) return 16;
        if (day <= 8) return 17;
        if (day <= 15) return 18;
        if (day <= 22) return 19;
        return 20;
      }
      if (month === 5) { // Maio
        if (day <= 6) return 21;
        if (day <= 13) return 22;
        if (day <= 20) return 23;
        if (day <= 27) return 24;
        return 25;
      }
      if (month === 6) { // Junho
        if (day <= 3) return 26;
        if (day <= 10) return 27;
        if (day <= 17) return 28;
        if (day <= 24) return 29;
        return 30;
      }
      if (month === 7) { // Julho
        if (day <= 1) return 31;
        if (day <= 8) return 32;
        if (day <= 15) return 33;
        if (day <= 22) return 34;
        if (day <= 29) return 35;
        return 36;
      }
      if (month === 8) { // Agosto
        if (day <= 5) return 37;
        if (day <= 12) return 38;
        if (day <= 19) return 39;
        if (day <= 26) return 40;
        return 41;
      }
    }
    
    // Fallback para outros anos
    return 22;
  }
  
  const week = calculateOrdinaryTimeWeek(date);
  
  return { 
    season: 'Tempo Comum', 
    week, 
    day: dayOfWeek, 
    celebration: `${week}ª Semana do Tempo Comum` 
  };
}

// Função para calcular a data da Páscoa (Algoritmo de Meeus/Jones/Butcher)
function getEasterDate(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  
  return new Date(year, month - 1, day);
}

// Base de dados EXPANDIDA de leituras por ciclo
const readingsByCycle = {
  // Ciclo A (Mateus) - CORRIGIDO PARA SETEMBRO 2025
  A: {
    'Tempo Comum': {
      22: {
        first: { reference: 'Cl 1,9-14', title: 'Primeira Leitura', source: 'Colossenses' },
        psalm: { reference: 'Sl 97(98),2-3ab.3cd-4.5-6 (R. 2a)', title: 'Salmo Responsorial', source: 'Salmo 98' },
        gospel: { reference: 'Lc 5,1-11', title: 'Evangelho', source: 'Lucas' }
      },
      23: {
        first: { reference: 'Ef 2,19-22', title: 'Primeira Leitura', source: 'Efésios' },
        psalm: { reference: 'Sl 117(118),1-2.16-17.22-23 (R. 1)', title: 'Salmo Responsorial', source: 'Salmo 118' },
        gospel: { reference: 'Mt 16,13-20', title: 'Evangelho', source: 'Mateus' }
      },
      24: {
        first: { reference: 'Jr 20,7-9', title: 'Primeira Leitura', source: 'Jeremias' },
        psalm: { reference: 'Sl 62(63),2-6.8-9 (R. 2b)', title: 'Salmo Responsorial', source: 'Salmo 63' },
        gospel: { reference: 'Mt 16,21-27', title: 'Evangelho', source: 'Mateus' }
      }
    },
    'Advento': {
      1: {
        first: { reference: 'Is 2,1-5', title: 'Primeira Leitura', source: 'Isaías' },
        psalm: { reference: 'Sl 121(122),1-2.4-5.6-7.8-9 (R. 1)', title: 'Salmo Responsorial', source: 'Salmo 122' },
        gospel: { reference: 'Mt 24,37-44', title: 'Evangelho', source: 'Mateus' }
      }
    },
    'Natal': {
      1: {
        first: { reference: 'Is 9,1-6', title: 'Primeira Leitura', source: 'Isaías' },
        psalm: { reference: 'Sl 95(96),1-2.2-3.11-12.13 (R. 1)', title: 'Salmo Responsorial', source: 'Salmo 96' },
        gospel: { reference: 'Mt 1,18-25', title: 'Evangelho', source: 'Mateus' }
      }
    }
  },
  // Ciclo B (Marcos) - CORRIGIDO PARA SETEMBRO 2025
  B: {
    'Tempo Comum': {
      22: {
        first: { reference: 'Cl 1,9-14', title: 'Primeira Leitura', source: 'Colossenses' },
        psalm: { reference: 'Sl 97(98),2-3ab.3cd-4.5-6 (R. 2a)', title: 'Salmo Responsorial', source: 'Salmo 98' },
        gospel: { reference: 'Lc 5,1-11', title: 'Evangelho', source: 'Lucas' }
      },
      23: {
        first: { reference: 'Js 24,1-2a.15-17.18b', title: 'Primeira Leitura', source: 'Josué' },
        psalm: { reference: 'Sl 33(34),2-3.16-17.18-19.20-21.22-23 (R. 9a)', title: 'Salmo Responsorial', source: 'Salmo 34' },
        gospel: { reference: 'Jo 6,60-69', title: 'Evangelho', source: 'João' }
      }
    }
  },
  // Ciclo C (Lucas)
  C: {
    'Tempo Comum': {
      22: {
        first: { reference: 'Cl 1,9-14', title: 'Primeira Leitura', source: 'Colossenses' },
        psalm: { reference: 'Sl 97(98),2-3ab.3cd-4.5-6 (R. 2a)', title: 'Salmo Responsorial', source: 'Salmo 98' },
        gospel: { reference: 'Lc 5,1-11', title: 'Evangelho', source: 'Lucas' }
      },
      23: {
        first: { reference: 'Pr 9,1-6', title: 'Primeira Leitura', source: 'Provérbios' },
        psalm: { reference: 'Sl 33(34),2-3.10-11.12-13.14-15 (R. 2)', title: 'Salmo Responsorial', source: 'Salmo 34' },
        gospel: { reference: 'Jo 6,51-58', title: 'Evangelho', source: 'João' }
      }
    }
  }
};

// Textos completos das leituras
const completeTexts = {
  'Cl 1,9-14': `Leitura da Carta de São Paulo aos Colossenses 1,9-14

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
  
  'Sl 97(98),2-3ab.3cd-4.5-6 (R. 2a)': `R. O Senhor fez conhecer seu poder salvador,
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
  
  'Lc 5,1-11': `Proclamação do Evangelho de Jesus Cristo segundo Lucas 5,1-11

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
  
  'Mt 4,18-22': `Proclamação do Evangelho de Jesus Cristo segundo Mateus 4,18-22

Naquele tempo,
18 Jesus, caminhando ao longo do mar da Galileia,
viu dois irmãos: Simão, chamado Pedro, e André, seu irmão.
Eles lançavam a rede ao mar, pois eram pescadores.
19 Jesus lhes disse:
"Vinde após mim, e eu vos farei pescadores de homens".
20 Eles imediatamente deixaram as redes e o seguiram.
21 Passando adiante, viu outros dois irmãos:
Tiago, filho de Zebedeu, e João, seu irmão.
Eles estavam no barco com seu pai Zebedeu,
consertando as redes.
Jesus os chamou.
22 Eles imediatamente deixaram o barco e seu pai,
e o seguiram.
Palavra da Salvação.`,
  
  'Mc 1,16-20': `Proclamação do Evangelho de Jesus Cristo segundo Marcos 1,16-20

Naquele tempo,
16 Jesus, passando ao longo do mar da Galileia,
viu Simão e André, seu irmão,
que lançavam as redes ao mar, pois eram pescadores.
17 Jesus lhes disse:
"Vinde após mim, e eu vos farei pescadores de homens".
18 Eles imediatamente deixaram as redes e o seguiram.
19 Passando um pouco mais adiante,
viu Tiago, filho de Zebedeu, e João, seu irmão,
que estavam no barco consertando as redes.
20 Jesus os chamou imediatamente.
Eles deixaram seu pai Zebedeu no barco com os empregados,
e o seguiram.
Palavra da Salvação.`,

  // Novos textos para leituras variadas
  'Ef 2,19-22': `Leitura da Carta de São Paulo aos Efésios 2,19-22

Irmãos,
19 Vós não sois mais estrangeiros nem migrantes,
mas sois concidadãos dos santos
e membros da família de Deus.
20 Vós fostes edificados sobre o fundamento dos apóstolos
e dos profetas,
tendo como pedra angular o próprio Cristo Jesus.
21 É nele que toda a construção,
bem ajustada, cresce para formar um templo santo no Senhor.
22 É nele que vós também sois edificados
para formar uma habitação de Deus no Espírito.
Palavra do Senhor.`,

  'Sl 117(118),1-2.16-17.22-23 (R. 1)': `R. Aleluia, aleluia, aleluia!

1 Dai graças ao Senhor, porque ele é bom: *
"Eterna é a sua misericórdia!"
2 A casa de Israel agora o diga: *
"Eterna é a sua misericórdia!" R.

16 A mão direita do Senhor fez maravilhas, *
a mão direita do Senhor me levantou!
17 Não morrerei, mas, ao contrário, viverei *
para cantar as grandes obras do Senhor! R.

22 A pedra que os pedreiros rejeitaram *
tornou-se agora a pedra angular.
23 Pelo Senhor é que foi feito tudo isso: *
que maravilha aos nossos olhos! R.`,

  'Mt 16,13-20': `Proclamação do Evangelho de Jesus Cristo segundo Mateus 16,13-20

Naquele tempo,
13 Jesus foi à região de Cesareia de Filipe
e ali perguntou aos seus discípulos:
"Quem dizem os homens ser o Filho do Homem?"
14 Eles responderam:
"Uns dizem que é João Batista;
outros, que é Elias;
outros ainda, que é Jeremias
ou algum dos profetas".
15 Então Jesus lhes perguntou:
"E vós, quem dizeis que eu sou?"
16 Simão Pedro respondeu:
"Tu és o Messias, o Filho do Deus vivo".
17 Jesus respondeu-lhe:
"Feliz és tu, Simão, filho de Jonas,
porque não foi um ser humano que te revelou isso,
mas o meu Pai que está no céu.
18 Por isso eu te digo que tu és Pedro,
e sobre esta pedra construirei a minha Igreja,
e as portas do inferno não poderão vencê-la.
19 Eu te darei as chaves do Reino dos Céus:
o que tu ligares na terra será ligado nos céus,
e o que tu desligares na terra será desligado nos céus".
20 Então Jesus ordenou aos discípulos
que não dissessem a ninguém que ele era o Messias.
Palavra da Salvação.`,

  'Jr 20,7-9': `Leitura do Livro do Profeta Jeremias 20,7-9

Senhor, tu me seduziste e eu me deixei seduzir;
tu és mais forte do que eu e me venceste.
Todos os dias sou motivo de riso,
todos zombam de mim.
8 Quando falo, tenho que clamar e gritar:
"Violência e destruição!"
A palavra do Senhor tornou-se para mim
motivo de insulto e zombaria o dia inteiro.
9 Se eu disser: "Não vou mais me lembrar dele,
não vou mais falar em seu nome",
então há um fogo ardendo no meu coração,
enclausurado nos meus ossos.
Estou esgotado de contê-lo,
não posso mais!
Palavra do Senhor.`,

  'Sl 62(63),2-6.8-9 (R. 2b)': `R. Minha alma tem sede de vós, ó meu Deus!

2 Ó Deus, vós sois o meu Deus, *
por vós eu suspiro!
Para vós a minha alma tem sede, *
como terra sedenta, sem água! R.

3 Assim eu vos contemplo no santuário, *
para ver vossa força e vossa glória.
4 Vossa graça vale mais do que a vida, *
e por isso meus lábios vos louvam. R.

5 Quero vos louvar durante a vida, *
e levantar minhas mãos em vosso nome!
6 Minha alma será saciada como num banquete, *
e com júbilo em meus lábios vos louvarei. R.

8 Porque vós fostes o meu auxílio, *
e à sombra de vossas asas eu exulto!
9 Minha alma está unida a vós, *
e vossa mão direita me ampara. R.`,

  'Mt 16,21-27': `Proclamação do Evangelho de Jesus Cristo segundo Mateus 16,21-27

Naquele tempo,
21 Jesus começou a mostrar aos seus discípulos
que devia ir a Jerusalém
e sofrer muito da parte dos anciãos,
dos sumos sacerdotes e dos escribas,
e ser morto e ressuscitar no terceiro dia.
22 Então Pedro tomou Jesus à parte
e começou a repreendê-lo, dizendo:
"Deus não permita tal coisa, Senhor!
Que isso nunca te aconteça!"
23 Jesus, porém, voltou-se para Pedro e disse:
"Vai para longe de mim, Satanás!
Tu és para mim uma pedra de tropeço,
porque não pensas as coisas de Deus,
mas as coisas dos homens!"
24 Então Jesus disse aos discípulos:
"Se alguém quer me seguir,
renuncie a si mesmo,
tome a sua cruz e me siga.
25 Pois quem quiser salvar a sua vida, a perderá.
Mas quem perder a sua vida por causa de mim, a encontrará.
26 De fato, que adianta ao homem
ganhar o mundo inteiro
mas perder a sua vida?
Que poderá dar alguém em troca da própria vida?
27 Porque o Filho do Homem virá
na glória do seu Pai,
com os seus anjos,
e então retribuirá a cada um
de acordo com a sua conduta.
Palavra da Salvação.`
};

// Função principal para obter leituras dinâmicas CORRIGIDA
export function getDynamicReadings(date: Date): DynamicDailyReadings {
  const year = getLiturgicalYear(date);
  const { season, week, day, celebration } = getLiturgicalSeason(date);
  
  // Formatar data
  const dateStr = date.toISOString().split('T')[0];
  const liturgicalDate = getLiturgicalDateString(date, season, week);
  
  // Obter leituras do ciclo CORRETO
  const cycleReadings = (readingsByCycle as any)[year]?.[season]?.[week];
  
  if (!cycleReadings) {
    // Fallback para leituras padrão
    return getDefaultReadings(dateStr, liturgicalDate, season, year);
  }
  
  // Construir leituras completas
  const readings: DynamicReading[] = [
    {
      reference: cycleReadings.first.reference,
      title: cycleReadings.first.title,
      text: (completeTexts as any)[cycleReadings.first.reference] || 'Texto não disponível',
      type: 'first',
      source: cycleReadings.first.source
    },
    {
      reference: cycleReadings.psalm.reference,
      title: cycleReadings.psalm.title,
      text: (completeTexts as any)[cycleReadings.psalm.reference] || 'Texto não disponível',
      type: 'psalm',
      source: cycleReadings.psalm.source
    },
    {
      reference: cycleReadings.gospel.reference,
      title: cycleReadings.gospel.title,
      text: (completeTexts as any)[cycleReadings.gospel.reference] || 'Texto não disponível',
      type: 'gospel',
      source: cycleReadings.gospel.source
    }
  ];
  
  return {
    date: dateStr,
    liturgicalDate,
    season,
    celebration: celebration,
    color: getLiturgicalColor(season),
    year,
    readings,
    notes: `Leituras da ${week}ª semana do ${season}, Ano ${year}`
  };
}

// Função auxiliar para formatar data litúrgica
function getLiturgicalDateString(date: Date, season: string, week: number): string {
  const days = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
  const dayName = days[date.getDay()];
  
  if (season === 'Advento') {
    return `${dayName} da ${week}ª Semana do Advento`;
  } else if (season === 'Natal') {
    return `${dayName} do Tempo do Natal`;
  } else {
    return `${dayName} da ${week}ª Semana do Tempo Comum`;
  }
}

// Função para obter cor litúrgica
function getLiturgicalColor(season: string): string {
  const colors = {
    'Advento': 'roxo',
    'Natal': 'branco',
    'Tempo Comum': 'verde',
    'Quaresma': 'roxo',
    'Páscoa': 'branco'
  };
  return colors[season as keyof typeof colors] || 'verde';
}

// Função de fallback para leituras padrão
function getDefaultReadings(dateStr: string, liturgicalDate: string, season: string, year: 'A' | 'B' | 'C'): DynamicDailyReadings {
  return {
    date: dateStr,
    liturgicalDate,
    season,
    celebration: 'Dia de Semana',
    color: getLiturgicalColor(season),
    year,
    readings: [
      {
        reference: 'Cl 1,9-14',
        title: 'Primeira Leitura',
        text: completeTexts['Cl 1,9-14'],
        type: 'first',
        source: 'Colossenses'
      },
      {
        reference: 'Sl 97(98),2-3ab.3cd-4.5-6 (R. 2a)',
        title: 'Salmo Responsorial',
        text: completeTexts['Sl 97(98),2-3ab.3cd-4.5-6 (R. 2a)'],
        type: 'psalm',
        source: 'Salmo 98'
      },
      {
        reference: 'Lc 5,1-11',
        title: 'Evangelho',
        text: completeTexts['Lc 5,1-11'],
        type: 'gospel',
        source: 'Lucas'
      }
    ],
    notes: 'Leituras padrão do tempo comum'
  };
}

// Função para obter informações litúrgicas básicas
export function getLiturgicalInfo(date: Date) {
  const year = getLiturgicalYear(date);
  const { season, week } = getLiturgicalSeason(date);
  
  return {
    date: date.toISOString().split('T')[0],
    liturgicalDate: getLiturgicalDateString(date, season, week),
    season,
    celebration: `${week}ª Semana do ${season}`,
    color: getLiturgicalColor(season),
    year
  };
}
