// Sistema de Workflow para Preparação de Missa - Ministério de Música

export interface Musician {
  id: string;
  name: string;
  instruments: string[];
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
  availability: {
    [day: string]: string[];
  };
  contactInfo: {
    email: string;
    phone: string;
  };
}

export interface MusicWithContext {
  id: string;
  title: string;
  artist: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  duration: number;
  instruments: string[];
  key: string;
  tempo: number;
  mood: string[];
  liturgicalThemes: string[];
  audioUrl?: string;
  sheetMusicUrl?: string;
  notes: string;
}

export interface ReadingAnalysis {
  themes: string[];
  emotions: string[];
  keywords: string[];
  liturgicalMood: string;
  musicalSuggestions: string[];
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface MusicSelection {
  entrance: MusicWithContext[];
  psalm: MusicWithContext[];
  offertory: MusicWithContext[];
  communion: MusicWithContext[];
  exit: MusicWithContext[];
  totalDuration: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface MusicianAssignment {
  [instrument: string]: any;
}

export interface RehearsalSchedule {
  rehearsals: {
    date: string;
    time: string;
    duration: number;
    musicians: Musician[];
    focus: string[];
    materials: string[];
  }[];
  soundCheck: {
    date: string;
    time: string;
    duration: number;
  };
}

export interface MusicSetlist {
  date: string;
  theme: string;
  songs: {
    order: number;
    music: MusicWithContext;
    musicians: Musician[];
    notes: string;
  }[];
  totalDuration: number;
}

export interface PracticeMaterials {
  setlist: MusicSetlist;
  sheetMusic: string[];
  audioFiles: string[];
  notes: string;
  timeline: string;
}

export interface NotificationStatus {
  musiciansNotified: boolean;
  remindersSent: boolean;
  materialsShared: boolean;
}

export interface MassPreparationWorkflow {
  date: string;
  readings: any;
  step1: {
    status: 'pending' | 'completed';
    analysis: ReadingAnalysis;
    repertoire: MusicSelection;
  };
  step2: {
    status: 'pending' | 'completed';
    musicians: MusicianAssignment;
    schedule: RehearsalSchedule;
  };
  step3: {
    status: 'pending' | 'completed';
    materials: PracticeMaterials;
    notifications: NotificationStatus;
  };
}

// Função principal do workflow
export async function createMassPreparationWorkflow(
  date: string,
  readings: any,
  musicians: Musician[]
): Promise<MassPreparationWorkflow> {
  
  const analysis = analyzeReadingsForMusic(readings);
  const repertoire = selectRepertoireBasedOnAnalysis(analysis, musicians);
  const assignment = assignMusiciansToRepertoire(repertoire, musicians);
  const schedule = createRehearsalSchedule(assignment, date);
  const materials = generatePracticeMaterials(repertoire, schedule);
  const notifications = { musiciansNotified: false, remindersSent: false, materialsShared: false };
  
  return {
    date,
    readings,
    step1: { status: 'completed', analysis, repertoire },
    step2: { status: 'completed', musicians: assignment, schedule },
    step3: { status: 'pending', materials, notifications }
  };
}

export function analyzeReadingsForMusic(readings: any): ReadingAnalysis {
  const allText = readings.readings.map((r: any) => r.text).join(' ');
  
  const themes = extractThemes(allText);
  const emotions = extractEmotions(allText);
  const keywords = extractKeywords(allText);
  const liturgicalMood = determineLiturgicalMood(readings.season, readings.celebration, themes);
  const musicalSuggestions = generateMusicalSuggestions(themes, emotions, liturgicalMood);
  const difficulty = determineDifficulty(readings.season, readings.celebration);
  
  return {
    themes,
    emotions,
    keywords,
    liturgicalMood,
    musicalSuggestions,
    difficulty
  };
}

export function selectRepertoireBasedOnAnalysis(
  analysis: ReadingAnalysis,
  musicians: Musician[]
): MusicSelection {
  
  const availableMusics = getAllMusics();
  
  const entrance = selectMusicsByCriteria(availableMusics, {
    category: 'entrada',
    themes: analysis.themes,
    difficulty: analysis.difficulty,
    instruments: getAvailableInstruments(musicians)
  });
  
  const psalm = selectMusicsByCriteria(availableMusics, {
    category: 'salmo',
    themes: analysis.themes,
    difficulty: analysis.difficulty,
    instruments: getAvailableInstruments(musicians)
  });
  
  const offertory = selectMusicsByCriteria(availableMusics, {
    category: 'ofertório',
    themes: analysis.themes,
    difficulty: analysis.difficulty,
    instruments: getAvailableInstruments(musicians)
  });
  
  const communion = selectMusicsByCriteria(availableMusics, {
    category: 'comunhão',
    themes: analysis.themes,
    difficulty: analysis.difficulty,
    instruments: getAvailableInstruments(musicians)
  });
  
  const exit = selectMusicsByCriteria(availableMusics, {
    category: 'saída',
    themes: analysis.themes,
    difficulty: analysis.difficulty,
    instruments: getAvailableInstruments(musicians)
  });
  
  const totalDuration = calculateTotalDuration([entrance, psalm, offertory, communion, exit]);
  const difficulty = calculateOverallDifficulty([entrance, psalm, offertory, communion, exit]);
  
  return {
    entrance,
    psalm,
    offertory,
    communion,
    exit,
    totalDuration,
    difficulty
  };
}

export function assignMusiciansToRepertoire(
  repertoire: MusicSelection,
  musicians: Musician[]
): MusicianAssignment {
  
  const assignment: any = {};
  
  const musiciansByInstrument: { [key: string]: Musician[] } = {};
  musicians.forEach(musician => {
    musician.instruments.forEach(instrument => {
      if (!musiciansByInstrument[instrument]) {
        musiciansByInstrument[instrument] = [];
      }
      musiciansByInstrument[instrument].push(musician);
    });
  });
  
  Object.keys(musiciansByInstrument).forEach(instrument => {
    assignment[instrument] = musiciansByInstrument[instrument];
  });
  
  const mostExperienced = musicians.reduce((prev, current) => 
    getSkillLevelValue(current.skillLevel) > getSkillLevelValue(prev.skillLevel) ? current : prev
  );
  assignment.rehearsalLeader = mostExperienced;
  
  return assignment as MusicianAssignment;
}

export function createRehearsalSchedule(
  assignment: MusicianAssignment,
  massDate: string
): RehearsalSchedule {
  
  const massDateObj = new Date(massDate);
  const rehearsals = [];
  
  const generalRehearsalDate = new Date(massDateObj);
  generalRehearsalDate.setDate(massDateObj.getDate() - 2);
  
  rehearsals.push({
    date: generalRehearsalDate.toISOString().split('T')[0],
    time: '19:00',
    duration: 120,
    musicians: Object.values(assignment).flat().filter(m => m.id !== assignment.rehearsalLeader?.id),
    focus: ['Repertório completo', 'Transições', 'Timing'],
    materials: ['Partituras', 'Áudio de referência']
  });
  
  const specificRehearsalDate = new Date(massDateObj);
  specificRehearsalDate.setDate(massDateObj.getDate() - 1);
  
  rehearsals.push({
    date: specificRehearsalDate.toISOString().split('T')[0],
    time: '20:00',
    duration: 90,
    musicians: Object.values(assignment).flat().filter(m => m.id !== assignment.rehearsalLeader?.id),
    focus: ['Ajustes finais', 'Dinâmica', 'Expressão'],
    materials: ['Partituras finais', 'Notas de ensaio']
  });
  
  const soundCheckDate = massDateObj.toISOString().split('T')[0];
  
  return {
    rehearsals,
    soundCheck: {
      date: soundCheckDate,
      time: '08:00',
      duration: 30
    }
  };
}

export function generatePracticeMaterials(
  repertoire: MusicSelection,
  schedule: RehearsalSchedule
): PracticeMaterials {
  
  const setlist: MusicSetlist = {
    date: new Date().toISOString().split('T')[0],
    theme: 'Preparação para Missa',
    songs: [],
    totalDuration: repertoire.totalDuration
  };
  
  let order = 1;
  repertoire.entrance.forEach(music => {
    setlist.songs.push({
      order: order++,
      music,
      musicians: [],
      notes: 'Música de entrada - preparar para início da missa'
    });
  });
  
  const sheetMusic = setlist.songs.map(song => song.music.sheetMusicUrl).filter((url): url is string => Boolean(url));
  const audioFiles = setlist.songs.map(song => song.music.audioUrl).filter((url): url is string => Boolean(url));
  
  const notes = `
    PREPARAÇÃO PARA MISSA - ${setlist.date}
    
    ENSAIOS:
    ${schedule.rehearsals.map(r => `- ${r.date} às ${r.time} (${r.duration}min)`).join('\n')}
    
    SOUND CHECK:
    - ${schedule.soundCheck.date} às ${schedule.soundCheck.time} (${schedule.soundCheck.duration}min)
    
    REPERTÓRIO:
    ${setlist.songs.map(s => `${s.order}. ${s.music.title} - ${s.music.artist}`).join('\n')}
    
    DURAÇÃO TOTAL: ${Math.round(repertoire.totalDuration / 60)} minutos
  `;
  
  const timeline = `
    TIMELINE DE PREPARAÇÃO:
    
    ${schedule.rehearsals[0].date}: Ensaio geral - Repertório completo
    ${schedule.rehearsals[1].date}: Ensaio específico - Ajustes finais
    ${schedule.soundCheck.date}: Sound check - Preparação final
  `;
  
  return {
    setlist,
    sheetMusic,
    audioFiles,
    notes,
    timeline
  };
}

function extractThemes(text: string): string[] {
  const themeKeywords = {
    'Esperança': ['esperança', 'esperar', 'confiar', 'futuro'],
    'Fé': ['fé', 'crer', 'confiança', 'confiar'],
    'Amor': ['amor', 'amar', 'caridade', 'bondade'],
    'Gratidão': ['gratidão', 'agradecer', 'louvar', 'bendizer'],
    'Conversão': ['conversão', 'arrependimento', 'mudança'],
    'Serviço': ['servir', 'serviço', 'ministério', 'ajudar']
  };
  
  const themes: string[] = [];
  Object.entries(themeKeywords).forEach(([theme, keywords]) => {
    if (keywords.some(keyword => text.toLowerCase().includes(keyword))) {
      themes.push(theme);
    }
  });
  
  return themes.length > 0 ? themes : ['Geral'];
}

function extractEmotions(text: string): string[] {
  const emotionKeywords = {
    'Alegria': ['alegria', 'feliz', 'gozo', 'júbilo'],
    'Paz': ['paz', 'tranquilidade', 'serenidade'],
    'Confiança': ['confiança', 'confiar', 'segurança'],
    'Humildade': ['humildade', 'humilde', 'simplicidade'],
    'Gratidão': ['gratidão', 'agradecido', 'louvor']
  };
  
  const emotions: string[] = [];
  Object.entries(emotionKeywords).forEach(([emotion, keywords]) => {
    if (keywords.some(keyword => text.toLowerCase().includes(keyword))) {
      emotions.push(emotion);
    }
  });
  
  return emotions.length > 0 ? emotions : ['Neutro'];
}

function extractKeywords(text: string): string[] {
  const words = text.toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(/\s+/)
    .filter(word => word.length > 3);
  
  const wordCount: { [key: string]: number } = {};
  words.forEach(word => {
    wordCount[word] = (wordCount[word] || 0) + 1;
  });
  
  return Object.entries(wordCount)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 10)
    .map(([word]) => word);
}

function determineLiturgicalMood(season: string, celebration: string, themes: string[]): string {
  if (celebration.includes('Páscoa') || celebration.includes('Ressurreição')) {
    return 'Celebração';
  }
  if (celebration.includes('Paixão') || celebration.includes('Cruz')) {
    return 'Sobriedade';
  }
  if (season.includes('Advento')) {
    return 'Expectativa';
  }
  if (season.includes('Natal')) {
    return 'Alegria';
  }
  if (themes.includes('Conversão')) {
    return 'Reflexão';
  }
  return 'Louvor';
}

function generateMusicalSuggestions(themes: string[], emotions: string[], mood: string): string[] {
  const suggestions: string[] = [];
  
  if (mood === 'Celebração') {
    suggestions.push('Cânticos alegres e festivos');
  }
  if (mood === 'Sobriedade') {
    suggestions.push('Músicas contemplativas e solenes');
  }
  if (mood === 'Expectativa') {
    suggestions.push('Cânticos de espera e preparação');
  }
  if (emotions.includes('Alegria')) {
    suggestions.push('Ritmos animados e vibrantes');
  }
  if (emotions.includes('Paz')) {
    suggestions.push('Melodias suaves e tranquilas');
  }
  
  return suggestions.length > 0 ? suggestions : ['Cânticos de louvor'];
}

function determineDifficulty(season: string, celebration: string): 'easy' | 'medium' | 'hard' {
  if (celebration.includes('Solenidade') || celebration.includes('Festa')) {
    return 'hard';
  }
  if (celebration.includes('Domingo')) {
    return 'medium';
  }
  return 'easy';
}

function selectMusicsByCriteria(
  availableMusics: any[],
  criteria: {
    category: string;
    themes: string[];
    difficulty: string;
    instruments: string[];
  }
): MusicWithContext[] {
  return availableMusics
    .filter(music => music.category === criteria.category)
    .slice(0, 3)
    .map(music => ({
      ...music,
      difficulty: 'medium' as const,
      instruments: ['Violão', 'Piano', 'Vocal'],
      key: 'C',
      tempo: 120,
      mood: ['Louvor'],
      liturgicalThemes: criteria.themes
    }));
}

function getAvailableInstruments(musicians: Musician[]): string[] {
  const instruments = new Set<string>();
  musicians.forEach(musician => {
    musician.instruments.forEach(instrument => instruments.add(instrument));
  });
  return Array.from(instruments);
}

function calculateTotalDuration(musicArrays: MusicWithContext[][]): number {
  return musicArrays.flat().reduce((total, music) => total + music.duration, 0);
}

function calculateOverallDifficulty(musicArrays: MusicWithContext[][]): 'easy' | 'medium' | 'hard' {
  const difficulties = musicArrays.flat().map(music => getSkillLevelValue(music.difficulty));
  const average = difficulties.reduce((sum, diff) => sum + diff, 0) / difficulties.length;
  
  if (average < 1.5) return 'easy';
  if (average < 2.5) return 'medium';
  return 'hard';
}

function getSkillLevelValue(level: string): number {
  switch (level) {
    case 'easy': return 1;
    case 'medium': return 2;
    case 'hard': return 3;
    default: return 2;
  }
}

function getAllMusics(): any[] {
  return [
    {
      id: '1',
      title: 'Vem, Espírito Santo',
      artist: 'Comunidade Canção Nova',
      category: 'entrada',
      difficulty: 'medium',
      duration: 240,
      instruments: ['Violão', 'Piano', 'Vocal'],
      key: 'C',
      tempo: 120,
      mood: ['Louvor'],
      liturgicalThemes: ['Espírito Santo', 'Pentecostes'],
      audioUrl: '/audio/vem-espirito-santo.mp3',
      sheetMusicUrl: '/sheets/vem-espirito-santo.pdf',
      notes: 'Música de entrada para missas do Espírito Santo'
    },
    {
      id: '2',
      title: 'Salmo 33',
      artist: 'Salmo Responsorial',
      category: 'salmo',
      difficulty: 'easy',
      duration: 180,
      instruments: ['Vocal', 'Piano'],
      key: 'D',
      tempo: 90,
      mood: ['Louvor', 'Gratidão'],
      liturgicalThemes: ['Louvor', 'Gratidão'],
      audioUrl: '/audio/salmo-33.mp3',
      sheetMusicUrl: '/sheets/salmo-33.pdf',
      notes: 'Salmo responsorial para missas de louvor'
    },
    {
      id: '3',
      title: 'Recebe, ó Deus',
      artist: 'Comunidade Canção Nova',
      category: 'ofertório',
      difficulty: 'medium',
      duration: 200,
      instruments: ['Violão', 'Piano', 'Vocal'],
      key: 'G',
      tempo: 110,
      mood: ['Oferta', 'Entrega'],
      liturgicalThemes: ['Oferta', 'Entrega'],
      audioUrl: '/audio/recebe-o-deus.mp3',
      sheetMusicUrl: '/sheets/recebe-o-deus.pdf',
      notes: 'Música de ofertório para missas'
    },
    {
      id: '4',
      title: 'Eu sou o pão da vida',
      artist: 'Comunidade Canção Nova',
      category: 'comunhão',
      difficulty: 'hard',
      duration: 280,
      instruments: ['Violão', 'Piano', 'Vocal', 'Flauta'],
      key: 'F',
      tempo: 100,
      mood: ['Adoração', 'Contemplação'],
      liturgicalThemes: ['Eucaristia', 'Comunhão'],
      audioUrl: '/audio/eu-sou-o-pao.mp3',
      sheetMusicUrl: '/sheets/eu-sou-o-pao.pdf',
      notes: 'Música de comunhão para missas'
    },
    {
      id: '5',
      title: 'Ide em paz',
      artist: 'Comunidade Canção Nova',
      category: 'saída',
      difficulty: 'easy',
      duration: 150,
      instruments: ['Violão', 'Vocal'],
      key: 'C',
      tempo: 80,
      mood: ['Paz', 'Envio'],
      liturgicalThemes: ['Paz', 'Missão'],
      audioUrl: '/audio/ide-em-paz.mp3',
      sheetMusicUrl: '/sheets/ide-em-paz.pdf',
      notes: 'Música de saída para missas'
    }
  ];
}
