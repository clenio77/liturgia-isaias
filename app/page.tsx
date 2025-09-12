'use client'

import { useState, useEffect } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Button } from '@/components/ui/button'
import { Modal } from '@/components/ui/modal'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { useAuth } from '@/contexts/AuthContext'
import { formatLiturgicalDate, getLiturgicalColor } from '@/lib/utils'
import { getLiturgicalData, LiturgicalData } from '@/lib/liturgical-calendar'
import { getCompleteMassSuggestions } from '@/lib/music-suggestions'
import { AudioPlayer } from '@/components/audio/AudioPlayer'
import { ReadingsModal } from '@/components/liturgy/ReadingsModal'
import { NewMassModal } from '@/components/modals/NewMassModal'
import { UploadModal } from '@/components/modals/UploadModal'
import { PresentationModal } from '@/components/modals/PresentationModal'
import { Toast } from '@/components/ui/toast'
import {
    Calendar,
    Music,
  Upload,
  Monitor,
  TrendingUp,
  Clock,
  Users,
  BookOpen,
  MessageSquare
} from 'lucide-react'

// Mock data - será substituído por dados reais da API
const mockStats = {
  totalSongs: 156,
  totalMasses: 23,
  thisWeekMasses: 3,
  activeUsers: 8
}

const mockRecentMasses = [
  {
    id: '1',
    date: new Date('2024-01-07'),
    title: '2º Domingo do Tempo Comum',
    liturgicalTime: 'ORDINARY' as const,
    songsCount: 5
  },
  {
    id: '2', 
    date: new Date('2024-01-14'),
    title: '3º Domingo do Tempo Comum',
    liturgicalTime: 'ORDINARY' as const,
    songsCount: 5
  }
]

const mockUpcomingMasses = [
  {
    id: '3',
    date: new Date('2024-01-21'),
    title: '4º Domingo do Tempo Comum',
    liturgicalTime: 'ORDINARY' as const,
    planned: false
  },
  {
    id: '4',
    date: new Date('2024-01-28'),
    title: '5º Domingo do Tempo Comum', 
    liturgicalTime: 'ORDINARY' as const,
    planned: false
  }
]

export default function Dashboard() {
  const { user, isAdmin } = useAuth()
  const [currentDate, setCurrentDate] = useState(new Date())

  // Estados para modais
  const [showNewMassModal, setShowNewMassModal] = useState(false)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [showPresentationModal, setShowPresentationModal] = useState(false)
  const [showSuggestionsModal, setShowSuggestionsModal] = useState(false)
  const [showReadingsModal, setShowReadingsModal] = useState(false)

  // Estados para dados litúrgicos
  const [liturgicalData, setLiturgicalData] = useState<LiturgicalData | null>(null)
  const [suggestions, setSuggestions] = useState<any>(null)
    const [newMass, setNewMass] = useState({
    title: '',
    date: '',
    time: '',
    liturgicalTime: 'ORDINARY'
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date())
    }, 60000) // Atualiza a cada minuto

    return () => clearInterval(timer)
  }, [])

  const handleLiturgyToday = () => {
    const today = new Date()
    const todayLiturgical = getLiturgicalData(today)

    console.log('Liturgia de hoje:', todayLiturgical)

    // Abrir modal de leituras do dia
    setShowReadingsModal(true)
  }

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Dashboard
            </h1>
            <p className="text-gray-600 text-sm sm:text-base">
              {formatLiturgicalDate(currentDate)}
            </p>
          </div>

          {/* TESTE DA IA - BANNER GRANDE */}
          <div className="mb-6 sm:mb-8 bg-gradient-to-r from-green-500 via-blue-500 to-purple-600 text-white p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl shadow-2xl">
            <div className="text-center">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4">🧠 IA LITÚRGICA FUNCIONANDO!</h2>
              <p className="text-sm sm:text-lg lg:text-xl mb-4 sm:mb-6 opacity-90">
                Clique no botão abaixo para testar as sugestões inteligentes
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
                <Button
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-gray-100 text-sm sm:text-base lg:text-lg px-4 sm:px-6 lg:px-8 py-3 sm:py-4"
                  onClick={() => {
                    setShowNewMassModal(true);
                  }}
                >
                  🎯 TESTAR IA AGORA
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-white text-white hover:bg-white hover:text-blue-600 text-sm sm:text-base lg:text-lg px-4 sm:px-6 lg:px-8 py-3 sm:py-4"
                  onClick={() => window.open('/demo', '_blank')}
                >
                  📊 Ver Demonstração
                </Button>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Masses */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Missas Recentes</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {mockRecentMasses.map((mass) => (
                    <div key={mass.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full bg-${getLiturgicalColor(mass.liturgicalTime)}-500`} />
                        <div>
                          <p className="font-medium text-gray-900">{mass.title}</p>
                          <p className="text-sm text-gray-500">
                            {formatLiturgicalDate(mass.date)}
                          </p>
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">
                        {mass.songsCount} músicas
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Upcoming Masses */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Próximas Missas</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {mockUpcomingMasses.map((mass) => (
                    <div key={mass.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full bg-${getLiturgicalColor(mass.liturgicalTime)}-500`} />
                        <div>
                          <p className="font-medium text-gray-900">{mass.title}</p>
                          <p className="text-sm text-gray-500">
                            {formatLiturgicalDate(mass.date)}
                          </p>
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        variant={mass.planned ? "secondary" : "default"}
                      >
                        {mass.planned ? 'Planejada' : 'Planejar'}
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-6 sm:mt-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Ações Rápidas</h2>

            {/* Banner de Demonstração */}
            <div className="mb-4 sm:mb-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white p-3 sm:p-4 rounded-lg">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h3 className="font-semibold mb-1 text-sm sm:text-base">🧠 IA Litúrgica Ativa!</h3>
                  <p className="text-xs sm:text-sm opacity-90">
                    Clique em "Nova Missa" → Selecione uma data → Veja sugestões inteligentes!
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-white text-blue-600 hover:bg-gray-100 text-xs sm:text-sm"
                  onClick={() => window.open('/demo', '_blank')}
                >
                  Ver Demo
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <Button
                className="h-20 flex-col space-y-2"
                variant="outline"
                onClick={() => setShowNewMassModal(true)}
              >
                <Calendar className="h-6 w-6" />
                <span>Nova Missa</span>
              </Button>

              <Button
                className="h-20 flex-col space-y-2"
                variant="outline"
                onClick={() => setShowUploadModal(true)}
              >
                <Upload className="h-6 w-6" />
                <span>Upload Música</span>
              </Button>

              <Button
                className="h-20 flex-col space-y-2"
                variant="outline"
                onClick={() => setShowPresentationModal(true)}
              >
                <Monitor className="h-6 w-6" />
                <span>Apresentação</span>
              </Button>

              <Button
                className="h-20 flex-col space-y-2"
                variant="outline"
                onClick={() => {
                  handleLiturgyToday()
                }}
              >
                <BookOpen className="h-6 w-6" />
                <span>📖 Leituras de Hoje</span>
              </Button>

              <Button
                className="h-20 flex-col space-y-2"
                variant="outline"
                onClick={() => {
                  // Abrir recursos pastorais diretamente
                  setShowReadingsModal(true);
                }}
              >
                <MessageSquare className="h-6 w-6" />
                <span>🛠️ Recursos Pastorais</span>
              </Button>
            
          
      </div>

      {/* Modais */}

      {/* Modal Nova Missa */}
      <NewMassModal
        isOpen={showNewMassModal}
        onClose={() => setShowNewMassModal(false)}
        setLiturgicalData={setLiturgicalData}
        setSuggestions={setSuggestions}
        setShowSuggestionsModal={setShowSuggestionsModal}
        setNewMass={setNewMass}
        newMass={newMass}
      />

      {/* Modal Upload Música */}
      <UploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
      />

      {/* Modal Apresentação */}
      <PresentationModal
        isOpen={showPresentationModal}
        onClose={() => setShowPresentationModal(false)}
      />

      {/* Modal Sugestões Inteligentes */}
      <Modal
        isOpen={showSuggestionsModal}
        onClose={() => setShowSuggestionsModal(false)}
        title="🧠 IA Litúrgica - Sugestões Inteligentes"
        size="xl"
      >
        {liturgicalData && suggestions && (
          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-medium text-blue-800 mb-2">Informações Litúrgicas</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <strong>Celebração:</strong> {liturgicalData.celebration}
                </div>
                <div>
                  <strong>Tempo:</strong> {liturgicalData.seasonName}
                </div>
                <div>
                  <strong>Cor Litúrgica:</strong>
                  <span className={`ml-2 px-2 py-1 rounded text-white text-xs ${
                    liturgicalData.color === 'green' ? 'bg-green-600' :
                    liturgicalData.color === 'purple' ? 'bg-purple-600' :
                    liturgicalData.color === 'white' ? 'bg-gray-600' :
                    liturgicalData.color === 'red' ? 'bg-red-600' :
                    'bg-pink-600'
                  }`}>
                    {liturgicalData.color}
                  </span>
                </div>
                <div>
                  <strong>Rank:</strong> {liturgicalData.rank}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Músicas Sugeridas</h3>

              {Object.entries(suggestions).map(([categoria, sugestoes]: [string, any]) => (
                <div key={categoria} className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-medium text-gray-800 mb-3 capitalize">
                    {categoria === 'ofertorio' ? 'Ofertório' : categoria}
                  </h4>

                  <div className="space-y-4">
                    {sugestoes.slice(0, 3).map((sugestao: any, index: number) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4 bg-white">
                        {/* Informações da Música */}
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <p className="font-medium text-gray-900 text-lg">
                              {sugestao.musicas[0].titulo}
                            </p>
                            <p className="text-sm text-gray-600 mb-1">
                              {sugestao.musicas[0].compositor} • Tom: {sugestao.musicas[0].tom}
                            </p>
                            <p className="text-xs text-green-600 mb-2">
                              ✨ Score: {sugestao.score}% • {sugestao.reason}
                            </p>
                          </div>

                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              Usar
                            </Button>
                          </div>
                        </div>

                        {/* Player de Áudio */}
                        {sugestao.audioSources && sugestao.audioSources.sources.length > 0 ? (
                          <div className="mt-3 pt-3 border-t border-gray-100">
                            <div className="mb-2 text-xs text-green-600">
                              🎵 Áudio disponível ({sugestao.audioSources.sources.length} fonte{sugestao.audioSources.sources.length > 1 ? 's' : ''})
                            </div>
                            <AudioPlayer
                              sources={sugestao.audioSources.sources}
                              title={sugestao.audioSources.title}
                              artist={sugestao.audioSources.artist}
                              compact={false}
                              showControls={true}
                              onPlay={() => console.log(`🎵 Reproduzindo: ${sugestao.audioSources.title}`)}
                            />
                          </div>
                        ) : (
                          <div className="mt-3 pt-3 border-t border-gray-100">
                            <div className="mb-2 text-xs text-yellow-600">
                              ⚠️ Debug: audioSources = {JSON.stringify(sugestao.audioSources)}
                            </div>
                          </div>
                        )}

                        {/* Fallback se não houver áudio */}
                        {(!sugestao.audioSources || sugestao.audioSources.sources.length === 0) && (
                          <div className="mt-3 pt-3 border-t border-gray-100">
                            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                              <p className="text-sm text-yellow-800 mb-2">
                                🎵 Áudio não disponível localmente
                              </p>
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    const query = encodeURIComponent(`${sugestao.musicas[0].titulo} ${sugestao.musicas[0].compositor} católica`);
                                    window.open(`https://www.youtube.com/results?search_query=${query}`, '_blank');
                                  }}
                                  className="text-red-600 border-red-200 hover:bg-red-50"
                                >
                                  🎬 YouTube
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    const query = encodeURIComponent(`${sugestao.musicas[0].titulo} ${sugestao.musicas[0].compositor}`);
                                    window.open(`https://open.spotify.com/search/${query}`, '_blank');
                                  }}
                                  className="text-green-600 border-green-200 hover:bg-green-50"
                                >
                                  🎵 Spotify
                                </Button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setShowSuggestionsModal(false)}>
                Fechar
              </Button>
              <Button onClick={() => {
                // Aqui você criaria o repertório com as sugestões
                console.log('Criando repertório com sugestões')
                setShowSuggestionsModal(false)
                alert('Repertório criado com as sugestões!')
              }}>
                Criar Repertório
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Modal Leituras Litúrgicas */}
      <ReadingsModal
        isOpen={showReadingsModal}
        onClose={() => setShowReadingsModal(false)}
        date={new Date()}
      />
    </AppLayout>
  )
}
