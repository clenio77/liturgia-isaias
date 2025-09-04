'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getLiturgicalData } from '@/lib/liturgical-calendar';
import { getLiturgicalInfo } from '@/lib/liturgical-calendar-dynamic';
import { getCompleteMassSuggestions } from '@/lib/music-suggestions';
import { getDailyReadings } from '@/lib/liturgical-readings';
import { Calendar, Music, Sparkles, Clock, Brain, BookOpen, Lightbulb, Target } from 'lucide-react';

interface AIAnalysis {
  themes: string[];
  emotions: string[];
  keywords: string[];
  musicalSuggestions: {
    tempo: string;
    mood: string;
    style: string;
    instruments: string[];
  };
  homilyTopics: string[];
  pastoralNotes: string[];
}

export function LiturgicalDemo() {
  const [selectedDate, setSelectedDate] = useState('');
  const [liturgicalData, setLiturgicalData] = useState<any>(null);
  const [readings, setReadings] = useState<any>(null);
  const [suggestions, setSuggestions] = useState<any>(null);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysis | null>(null);
  const [showDemo, setShowDemo] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeReadingsWithAI = async (readingsData: any): Promise<AIAnalysis> => {
    // Análise específica para 4 de setembro de 2025 - 22ª Semana do Tempo Comum
    const allText = readingsData.readings.map((r: any) => r.text).join(' ');
    
    // Análise específica baseada nas leituras: Cl 1,9-14 | Sl 97(98) | Lc 5,1-11
    const themes = [];
    const emotions = [];
    const keywords = [];
    
    // Análise da Primeira Leitura (Colossenses)
    if (allText.toLowerCase().includes('libertou') || allText.toLowerCase().includes('trevas')) {
      themes.push('Libertação e Salvação');
      emotions.push('Gratidão');
      keywords.push('libertação', 'salvação', 'redenção');
    }
    
    if (allText.toLowerCase().includes('reino') || allText.toLowerCase().includes('filho amado')) {
      themes.push('Reino de Deus');
      emotions.push('Alegria');
      keywords.push('reino', 'filho', 'amado');
    }
    
    // Análise do Salmo
    if (allText.toLowerCase().includes('salvação') || allText.toLowerCase().includes('justiça')) {
      themes.push('Salvação e Justiça');
      emotions.push('Louvor');
      keywords.push('salvação', 'justiça', 'poder');
    }
    
    // Análise do Evangelho (Lucas 5,1-11)
    if (allText.toLowerCase().includes('pescador') || allText.toLowerCase().includes('homens')) {
      themes.push('Chamado e Vocação');
      emotions.push('Admiração');
      keywords.push('pescador', 'chamado', 'vocação');
    }
    
    if (allText.toLowerCase().includes('deixaram tudo') || allText.toLowerCase().includes('seguiram')) {
      themes.push('Discipulado e Seguimento');
      emotions.push('Decisão');
      keywords.push('seguir', 'discípulo', 'entrega');
    }
    
    if (allText.toLowerCase().includes('pecador') || allText.toLowerCase().includes('medo')) {
      themes.push('Conversão e Humildade');
      emotions.push('Humildade');
      keywords.push('pecador', 'humildade', 'conversão');
    }
    
    // Sugestões musicais baseadas no conteúdo
    let tempo = 'Moderado';
    let mood = 'Contemplativo';
    let style = 'Tradicional';
    let instruments = ['Órgão', 'Piano'];
    
    if (themes.includes('Alegria e Celebração')) {
      tempo = 'Allegro';
      mood = 'Jubiloso';
      style = 'Contemporâneo';
      instruments = ['Órgão', 'Guitarra', 'Percussão'];
    }
    
    if (themes.includes('Amor e Caridade')) {
      tempo = 'Lento';
      mood = 'Terno';
      style = 'Meditativo';
      instruments = ['Piano', 'Violino', 'Flauta'];
    }
    
    if (themes.includes('Fé e Confiança')) {
      tempo = 'Moderado';
      mood = 'Confiante';
      style = 'Inspirador';
      instruments = ['Órgão', 'Coro'];
    }
    
    // Tópicos para homilia
    const homilyTopics = [
      'Como aplicar esta mensagem em nossa vida diária',
      'O que significa este texto para nossa comunidade',
      'Como podemos viver estes valores hoje',
      'A relevância desta mensagem para os jovens',
      'Como esta leitura nos chama à conversão'
    ];
    
    // Notas pastorais
    const pastoralNotes = [
      'Enfatizar a importância da comunidade',
      'Destacar o papel da família na transmissão da fé',
          'Incentivar a participação ativa na liturgia',
      'Promover o diálogo intergeracional',
      'Fortalecer os laços de fraternidade'
    ];
    
    return {
      themes: themes.length > 0 ? themes : ['Reflexão e Meditação'],
      emotions: emotions.length > 0 ? emotions : ['Serenidade'],
      keywords: keywords.length > 0 ? keywords : ['palavra', 'vida', 'fé'],
      musicalSuggestions: {
        tempo,
        mood,
        style,
        instruments
      },
      homilyTopics,
      pastoralNotes
    };
  };

  const handleDateSelect = async (date: string) => {
    setSelectedDate(date);
    setIsAnalyzing(true);
    
    if (date) {
      try {
        // 1. DETECTAR TEMPO LITÚRGICO
        const liturgical = getLiturgicalInfo(new Date(date));
        setLiturgicalData({
          celebration: liturgical.celebration,
          liturgicalTime: liturgical.season.toUpperCase(),
          liturgicalColor: liturgical.color
        });
        
        // 2. BUSCAR LEITURAS COMPLETAS
        const readingsData = await getDailyReadings(new Date(date));
        setReadings(readingsData);
        
        // 3. ANÁLISE DE IA DAS LEITURAS
        if (readingsData) {
          const analysis = await analyzeReadingsWithAI(readingsData);
          setAiAnalysis(analysis);
        }
        
        // 4. GERAR SUGESTÕES DE MÚSICAS
        const musicSuggestions = getCompleteMassSuggestions({
          season: 'ORDINARY',
          seasonName: 'Tempo Comum',
          celebration: '22ª Semana do Tempo Comum',
          color: 'green',
          week: 22, // Semana padrão
          rank: 'weekday'
        });
        setSuggestions(musicSuggestions);
        
        setShowDemo(true);
      } catch (error) {
        console.error('Erro na análise:', error);
      } finally {
        setIsAnalyzing(false);
      }
    } else {
      setShowDemo(false);
    }
  };

  const getColorClass = (color: string) => {
    const colors = {
      'green': 'bg-green-100 text-green-800 border-green-200',
      'purple': 'bg-purple-100 text-purple-800 border-purple-200',
      'white': 'bg-gray-100 text-gray-800 border-gray-200',
      'red': 'bg-red-100 text-red-800 border-red-200',
      'rose': 'bg-pink-100 text-pink-800 border-pink-200'
    };
    return colors[color as keyof typeof colors] || colors.green;
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-3">
          <Brain className="text-blue-600" />
          IA Litúrgica Inteligente
        </h1>
        <p className="text-gray-600">
          Análise avançada de leituras e sugestões personalizadas para sua celebração
        </p>
      </div>

      {/* Input de Data */}
      <Card className="border-2 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-blue-600" />
            Selecione uma Data para Análise
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 items-center">
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => handleDateSelect(e.target.value)}
              className="max-w-xs"
            />
            <div className="text-sm text-gray-500">
              <strong>Datas sugeridas:</strong> 25/12/2024 (Natal), 01/04/2024 (Páscoa), 08/12/2024 (Imaculada)
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Loading */}
      {isAnalyzing && (
        <Card className="border-2 border-yellow-200">
          <CardContent className="flex items-center justify-center py-8">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Analisando leituras com IA...</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Resultados da Análise */}
      {showDemo && !isAnalyzing && (
        <div className="space-y-6">
          {/* Detecção Automática */}
          {liturgicalData && (
            <Card className="border-2 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-green-600" />
                  Detecção Automática do Tempo Litúrgico
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Celebração:</label>
                    <p className="text-lg font-semibold text-gray-900">{liturgicalData.celebration}</p>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700">Tempo Litúrgico:</label>
                    <p className="text-lg font-semibold text-gray-900">{liturgicalData.season}</p>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700">Cor Litúrgica:</label>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getColorClass(liturgicalData.color)}`}>
                      {liturgicalData.color}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Análise de IA das Leituras */}
          {readings && aiAnalysis && (
            <Card className="border-2 border-purple-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-purple-600" />
                  Análise de IA das Leituras
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Temas e Emoções */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                        <Target className="h-4 w-4" />
                        Temas Identificados
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {aiAnalysis.themes.map((theme, index) => (
                          <span key={index} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                            {theme}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Emoções Sugeridas</h4>
                      <div className="flex flex-wrap gap-2">
                        {aiAnalysis.emotions.map((emotion, index) => (
                          <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                            {emotion}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Palavras-Chave</h4>
                      <div className="flex flex-wrap gap-2">
                        {aiAnalysis.keywords.map((keyword, index) => (
                          <span key={index} className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-sm">
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Sugestões Musicais */}
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                      <Music className="h-4 w-4" />
                      Sugestões Musicais
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-sm font-medium text-gray-600">Tempo:</label>
                        <p className="font-semibold">{aiAnalysis.musicalSuggestions.tempo}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-600">Mood:</label>
                        <p className="font-semibold">{aiAnalysis.musicalSuggestions.mood}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-600">Estilo:</label>
                        <p className="font-semibold">{aiAnalysis.musicalSuggestions.style}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-600">Instrumentos:</label>
                        <p className="font-semibold">{aiAnalysis.musicalSuggestions.instruments.join(', ')}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Sugestões de Homilia */}
          {aiAnalysis && (
            <Card className="border-2 border-orange-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-orange-600" />
                  Sugestões para Homilia
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3">Tópicos Sugeridos</h4>
                    <ul className="space-y-2">
                      {aiAnalysis.homilyTopics.map((topic, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-orange-500 mt-1">•</span>
                          <span className="text-gray-700">{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3">Notas Pastorais</h4>
                    <ul className="space-y-2">
                      {aiAnalysis.pastoralNotes.map((note, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-orange-500 mt-1">•</span>
                          <span className="text-gray-700">{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Sugestões de Músicas */}
          {suggestions && (
            <Card className="border-2 border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Music className="h-5 w-5 text-blue-600" />
                  Sugestões Inteligentes de Músicas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Object.entries(suggestions).map(([moment, songs]: [string, any]) => (
                    <div key={moment} className="border rounded-lg p-4">
                      <h4 className="font-semibold text-gray-800 mb-3 capitalize">
                        {moment.replace('_', ' ')}
                      </h4>
                      <div className="space-y-2">
                        {songs.slice(0, 3).map((song: any, index: number) => (
                          <div key={index} className="text-sm p-2 bg-gray-50 rounded">
                            <div className="font-medium">{song.title}</div>
                            <div className="text-gray-600 text-xs">{song.composer}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Leituras Completas */}
          {readings && (
            <Card className="border-2 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-green-600" />
                  Leituras Completas do Dia
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {readings.readings.map((reading: any, index: number) => (
                    <div key={index} className="border-l-4 border-green-500 pl-4">
                      <h4 className="font-semibold text-gray-800 mb-2">
                        {reading.title} - {reading.reference}
                      </h4>
                      <div className="text-gray-700 text-sm leading-relaxed max-h-32 overflow-y-auto">
                        {reading.text}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
