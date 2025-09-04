'use client';

import { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MusicWorkflowManager } from '@/components/music/MusicWorkflowManager';
import { Musician } from '@/lib/music-workflow';
import { 
  Music, 
  Calendar, 
  Users, 
  Plus, 
  Search, 
  Filter, 
  Play, 
  Download,
  Share2,
  Settings
} from 'lucide-react';

export default function RepertorioPage() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [musics, setMusics] = useState<any[]>([]);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [readings, setReadings] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState<'workflow' | 'list'>('workflow');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    loadData();
  }, [selectedDate]);

  const loadData = async () => {
    setLoading(true);
    try {
      const dateKey = selectedDate.toISOString().split('T')[0];
      
      // Buscar leituras
      const readingsResponse = await fetch(`/api/readings/${dateKey}`);
      const readingsData = await readingsResponse.json();
      setReadings(readingsData);

      // Buscar músicas
      const musicsResponse = await fetch('/api/musics');
      const musicsData = await musicsResponse.json();
      setMusics(musicsData.musics || []);

      // Buscar sugestões
      const suggestionsResponse = await fetch(`/api/musics/suggestions?date=${dateKey}`);
      const suggestionsData = await suggestionsResponse.json();
      setSuggestions(suggestionsData.suggestions || []);

    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  const navigateDate = (direction: 'prev' | 'next') => {
    const newDate = new Date(selectedDate);
    newDate.setDate(selectedDate.getDate() + (direction === 'next' ? 1 : -1));
    setSelectedDate(newDate);
  };

  const goToToday = () => {
    setSelectedDate(new Date());
  };

  const filteredMusics = musics.filter(music => {
    const matchesSearch = music.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         music.artist.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || music.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', 'entrada', 'salmo', 'ofertório', 'comunhão', 'saída', 'louvor', 'adoracao'];

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
              <Music className="text-purple-600" />
              Repertório Musical
            </h1>
            <p className="text-gray-600 text-sm sm:text-base">
              Prepare o repertório musical para as missas com workflow inteligente
            </p>
          </div>

          {/* Controles de Data */}
          <Card className="p-4 mb-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigateDate('prev')}
                >
                  Anterior
                </Button>
                
                <Input
                  type="date"
                  value={selectedDate.toISOString().split('T')[0]}
                  onChange={(e) => setSelectedDate(new Date(e.target.value))}
                  className="w-auto"
                />
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigateDate('next')}
                >
                  Próximo
                </Button>
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={goToToday}
                >
                  Hoje
                </Button>
                
                <div className="flex gap-2">
                  <Button
                    variant={viewMode === 'workflow' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('workflow')}
                  >
                    Workflow
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                  >
                    Lista
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Informações do Dia */}
          {readings && (
            <Card className="p-4 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Data Litúrgica</h3>
                  <p className="text-gray-600">{readings.celebration}</p>
                  <p className="text-sm text-gray-500">{readings.season}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Temas Identificados</h3>
                  <div className="flex flex-wrap gap-1">
                    {suggestions.slice(0, 3).map((suggestion, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {suggestion.theme}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Ministério</h3>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">3 músicos</span>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Conteúdo Principal */}
          {viewMode === 'workflow' ? (
            <MusicWorkflowManager 
              selectedDate={selectedDate}
            />
          ) : (
            <div className="space-y-6">
              {/* Filtros e Busca */}
              <Card className="p-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Buscar músicas..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                    >
                      {categories.map(category => (
                        <option key={category} value={category}>
                          {category === 'all' ? 'Todas' : 
                           category === 'entrada' ? 'Entrada' :
                           category === 'salmo' ? 'Salmo' :
                           category === 'ofertório' ? 'Ofertório' :
                           category === 'comunhão' ? 'Comunhão' :
                           category === 'saída' ? 'Saída' :
                           category === 'louvor' ? 'Louvor' :
                           category === 'adoracao' ? 'Adoração' : category}
                        </option>
                      ))}
                    </select>
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Lista de Músicas */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredMusics.map((music, index) => (
                  <Card key={index} className="p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-sm">{music.title}</h3>
                        <p className="text-xs text-gray-600">{music.artist}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {music.category}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost">
                          <Play className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                      <Button size="sm" variant="outline">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>

              {filteredMusics.length === 0 && (
                <Card className="p-8 text-center">
                  <Music className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Nenhuma música encontrada
                  </h3>
                  <p className="text-gray-600">
                    Tente ajustar os filtros ou adicionar novas músicas ao repertório.
                  </p>
                </Card>
              )}
            </div>
          )}

          {/* Ações Globais */}
          <div className="mt-8 flex gap-3">
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Adicionar Música
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Share2 className="h-4 w-4" />
              Compartilhar Repertório
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Configurações
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
