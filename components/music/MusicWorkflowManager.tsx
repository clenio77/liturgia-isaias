'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  MassPreparationWorkflow,
  Musician,
  ReadingAnalysis,
  MusicSelection,
  RehearsalSchedule
} from '@/lib/music-workflow';
import { 
  Music, 
  Users, 
  Calendar, 
  FileText, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Play,
  Download,
  Share2
} from 'lucide-react';

interface MusicWorkflowManagerProps {
  selectedDate: Date;
}

export function MusicWorkflowManager({ selectedDate }: MusicWorkflowManagerProps) {
  const [workflow, setWorkflow] = useState<MassPreparationWorkflow | null>(null);
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [readings, setReadings] = useState<any>(null);
  const [musicians, setMusicians] = useState<Musician[]>([]);

  useEffect(() => {
    loadWorkflow();
  }, [selectedDate]);

  const loadWorkflow = async () => {
    setLoading(true);
    try {
      const dateKey = selectedDate.toISOString().split('T')[0];
      
      // Buscar workflow da API
      const response = await fetch(`/api/workflow?date=${dateKey}`);
      const data = await response.json();
      
      if (data.success) {
        setWorkflow(data.workflow);
        setMusicians(data.musicians);
        setReadings(data.workflow.readings);
      } else {
        console.error('Erro ao carregar workflow:', data.error);
      }
    } catch (error) {
      console.error('Erro ao carregar workflow:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStepStatus = (step: number) => {
    if (!workflow) return 'pending';
    switch (step) {
      case 1: return workflow.step1.status;
      case 2: return workflow.step2.status;
      case 3: return workflow.step3.status;
      default: return 'pending';
    }
  };

  const getStepIcon = (step: number) => {
    const status = getStepStatus(step);
    if (status === 'completed') return <CheckCircle className="h-5 w-5 text-green-600" />;
    if (status === 'pending') return <Clock className="h-5 w-5 text-gray-400" />;
    return <AlertCircle className="h-5 w-5 text-yellow-600" />;
  };

  const getStepColor = (step: number) => {
    const status = getStepStatus(step);
    if (status === 'completed') return 'bg-green-50 border-green-200';
    if (status === 'pending') return 'bg-gray-50 border-gray-200';
    return 'bg-yellow-50 border-yellow-200';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Preparando workflow musical...</span>
      </div>
    );
  }

  if (!workflow) {
    return (
      <Card className="p-6">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Workflow não disponível
          </h3>
          <p className="text-gray-600 mb-4">
            Não foi possível carregar o workflow para esta data.
          </p>
          <Button onClick={loadWorkflow} variant="outline">
            Tentar novamente
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header do Workflow */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Music className="h-6 w-6 text-purple-600" />
              Workflow de Preparação Musical
            </h2>
            <p className="text-gray-600">
              {selectedDate.toLocaleDateString('pt-BR', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
          <Badge variant="outline" className="text-sm">
            {workflow.step1.repertoire.difficulty} • {Math.round(workflow.step1.repertoire.totalDuration / 60)}min
          </Badge>
        </div>

        {/* Progress Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {[
            { step: 1, title: 'Análise & Repertório', icon: <FileText className="h-4 w-4" /> },
            { step: 2, title: 'Organização', icon: <Users className="h-4 w-4" /> },
            { step: 3, title: 'Materiais', icon: <Download className="h-4 w-4" /> }
          ].map(({ step, title, icon }) => (
            <div
              key={step}
              className={`p-4 rounded-lg border-2 ${getStepColor(step)} cursor-pointer transition-colors`}
              onClick={() => setCurrentStep(step)}
            >
              <div className="flex items-center gap-3">
                {getStepIcon(step)}
                <div>
                  <h3 className="font-medium text-gray-900">{title}</h3>
                  <p className="text-sm text-gray-600">
                    {getStepStatus(step) === 'completed' ? 'Concluído' : 'Pendente'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Step 1: Análise e Repertório */}
      {currentStep === 1 && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <FileText className="h-5 w-5 text-blue-600" />
            Análise das Leituras e Seleção de Repertório
          </h3>

          {/* Análise das Leituras */}
          <div className="mb-6">
            <h4 className="font-medium text-gray-900 mb-3">Análise das Leituras</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h5 className="font-medium text-blue-900 mb-2">Temas Identificados</h5>
                <div className="flex flex-wrap gap-1">
                  {workflow.step1.analysis.themes.map((theme, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {theme}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h5 className="font-medium text-green-900 mb-2">Mood Litúrgico</h5>
                <Badge variant="outline" className="text-green-700">
                  {workflow.step1.analysis.liturgicalMood}
                </Badge>
              </div>
            </div>
          </div>

          {/* Repertório Selecionado */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Repertório Sugerido</h4>
            <div className="space-y-3">
              {Object.entries(workflow.step1.repertoire).filter(([key]) => 
                !['totalDuration', 'difficulty'].includes(key)
              ).map(([category, musics]) => (
                <div key={category} className="border rounded-lg p-4">
                  <h5 className="font-medium text-gray-900 mb-2 capitalize">
                    {category === 'entrance' ? 'Entrada' :
                     category === 'psalm' ? 'Salmo' :
                     category === 'offertory' ? 'Ofertório' :
                     category === 'communion' ? 'Comunhão' :
                     category === 'exit' ? 'Saída' : category}
                  </h5>
                  <div className="space-y-2">
                    {Array.isArray(musics) && musics.map((music, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div>
                          <p className="font-medium text-sm">{music.title}</p>
                          <p className="text-xs text-gray-600">{music.artist}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {music.difficulty}
                          </Badge>
                          <Button size="sm" variant="ghost">
                            <Play className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}

      {/* Step 2: Organização */}
      {currentStep === 2 && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Users className="h-5 w-5 text-green-600" />
            Organização dos Músicos e Ensaios
          </h3>

          {/* Atribuição de Músicos */}
          <div className="mb-6">
            <h4 className="font-medium text-gray-900 mb-3">Atribuição de Músicos</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(workflow.step2.musicians).filter(([key]) => 
                !['rehearsalLeader', 'soundTech'].includes(key)
              ).map(([instrument, musicians]) => (
                <div key={instrument} className="border rounded-lg p-4">
                  <h5 className="font-medium text-gray-900 mb-2">{instrument}</h5>
                  <div className="space-y-1">
                    {Array.isArray(musicians) && musicians.map((musician, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm">{musician.name}</span>
                        <Badge variant="outline" className="text-xs">
                          {musician.skillLevel}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cronograma de Ensaios */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Cronograma de Ensaios</h4>
            <div className="space-y-3">
              {workflow.step2.schedule.rehearsals.map((rehearsal, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium text-gray-900">
                      Ensaio {index + 1} - {rehearsal.date}
                    </h5>
                    <Badge variant="outline">
                      {rehearsal.time} ({rehearsal.duration}min)
                    </Badge>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p><strong>Foco:</strong> {rehearsal.focus.join(', ')}</p>
                    <p><strong>Materiais:</strong> {rehearsal.materials.join(', ')}</p>
                  </div>
                </div>
              ))}
              
              <div className="border rounded-lg p-4 bg-yellow-50">
                <div className="flex items-center justify-between">
                  <h5 className="font-medium text-gray-900">Sound Check</h5>
                  <Badge variant="outline">
                    {workflow.step2.schedule.soundCheck.time} ({workflow.step2.schedule.soundCheck.duration}min)
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  {workflow.step2.schedule.soundCheck.date}
                </p>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Step 3: Materiais */}
      {currentStep === 3 && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Download className="h-5 w-5 text-purple-600" />
            Materiais de Prática e Notificações
          </h3>

          {/* Setlist */}
          <div className="mb-6">
            <h4 className="font-medium text-gray-900 mb-3">Setlist da Missa</h4>
            <div className="border rounded-lg p-4">
              <div className="space-y-2">
                {workflow.step3.materials.setlist.songs.map((song, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-gray-500 w-6">{song.order}</span>
                      <div>
                        <p className="font-medium text-sm">{song.music.title}</p>
                        <p className="text-xs text-gray-600">{song.music.artist}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="ghost">
                        <Play className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Notas e Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Notas de Preparação</h4>
              <div className="border rounded-lg p-4 bg-blue-50">
                <pre className="text-sm text-gray-700 whitespace-pre-wrap">
                  {workflow.step3.materials.notes}
                </pre>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Timeline</h4>
              <div className="border rounded-lg p-4 bg-green-50">
                <pre className="text-sm text-gray-700 whitespace-pre-wrap">
                  {workflow.step3.materials.timeline}
                </pre>
              </div>
            </div>
          </div>

          {/* Ações */}
          <div className="mt-6 flex gap-3">
            <Button className="flex items-center gap-2">
              <Share2 className="h-4 w-4" />
              Compartilhar com Ministério
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Baixar Materiais
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
