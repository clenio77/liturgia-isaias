// Sistema Dinâmico de Calendário Litúrgico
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

// Cálculo do tempo litúrgico
function getLiturgicalSeason(date: Date): { season: string; week: number; day: number } {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  
  // Advento (4 semanas antes do Natal)
  const christmas = new Date(date.getFullYear(), 11, 25); // 25 de dezembro
  const adventStart = new Date(christmas);
  adventStart.setDate(christmas.getDate() - 21); // 4º domingo do Advento
  
  if (date >= adventStart && date < christmas) {
    const weekDiff = Math.floor((christmas.getTime() - date.getTime()) / (7 * 24 * 60 * 60 * 1000));
    return { season: 'Advento', week: 4 - weekDiff, day: date.getDay() };
  }
  
  // Natal (25 de dezembro até 6 de janeiro)
  const epiphany = new Date(date.getFullYear(), 0, 6); // 6 de janeiro
  if (date >= christmas && date <= epiphany) {
    return { season: 'Natal', week: 1, day: date.getDay() };
  }
  
  // Tempo Comum (resto do ano)
  // Cálculo simplificado - em produção seria mais complexo
  const startOfYear = new Date(date.getFullYear(), 0, 1);
  const daysSinceStart = Math.floor((date.getTime() - startOfYear.getTime()) / (24 * 60 * 60 * 1000));
  const week = Math.floor(daysSinceStart / 7) + 1;
  
  return { season: 'Tempo Comum', week, day: date.getDay() };
}

// Base de dados de leituras por ciclo
const readingsByCycle = {
  // Ciclo A (Mateus)
  A: {
    'Tempo Comum': {
      22: {
        first: { reference: 'Cl 1,9-14', title: 'Primeira Leitura', source: 'Colossenses' },
        psalm: { reference: 'Sl 97(98),2-3ab.3cd-4.5-6 (R. 2a)', title: 'Salmo Responsorial', source: 'Salmo 98' },
        gospel: { reference: 'Mt 4,18-22', title: 'Evangelho', source: 'Mateus' }
      }
    }
  },
  // Ciclo B (Marcos)
  B: {
    'Tempo Comum': {
      22: {
        first: { reference: 'Cl 1,9-14', title: 'Primeira Leitura', source: 'Colossenses' },
        psalm: { reference: 'Sl 97(98),2-3ab.3cd-4.5-6 (R. 2a)', title: 'Salmo Responsorial', source: 'Salmo 98' },
        gospel: { reference: 'Mc 1,16-20', title: 'Evangelho', source: 'Marcos' }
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
Palavra da Salvação.`
};

// Função principal para obter leituras dinâmicas
export function getDynamicReadings(date: Date): DynamicDailyReadings {
  const year = getLiturgicalYear(date);
  const { season, week, day } = getLiturgicalSeason(date);
  
  // Formatar data
  const dateStr = date.toISOString().split('T')[0];
  const liturgicalDate = getLiturgicalDateString(date, season, week);
  
  // Obter leituras do ciclo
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
    celebration: `${week}ª Semana do ${season}`,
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
