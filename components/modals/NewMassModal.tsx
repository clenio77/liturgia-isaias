import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Modal } from '@/components/ui/modal'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { getLiturgicalData, LiturgicalData } from '@/lib/liturgical-calendar'
import { getCompleteMassSuggestions } from '@/lib/music-suggestions'

interface NewMassModalProps {
  isOpen: boolean
  onClose: () => void
  setLiturgicalData: (data: LiturgicalData | null) => void
  setSuggestions: (suggestions: any) => void
  setShowSuggestionsModal: (show: boolean) => void
  setNewMass: (mass: any) => void
  newMass: any
}

export function NewMassModal({ isOpen, onClose, setLiturgicalData, setSuggestions, setShowSuggestionsModal, setNewMass, newMass }: NewMassModalProps) {

  const handleDateChange = (date: string) => {
    setNewMass({...newMass, date})

    if (date) {
      const selectedDate = new Date(date)
      const liturgicalInfo = getLiturgicalData(selectedDate)

      // Atualizar automaticamente o tempo litúrgico
      setNewMass(prev => ({
        ...prev,
        date,
        liturgicalTime: liturgicalInfo.season,
        title: prev.title || liturgicalInfo.celebration
      }))

      // Feedback imediato para o usuário
      setTimeout(() => {
        alert(`🧠 IA DETECTOU AUTOMATICAMENTE:\n\n📅 ${liturgicalInfo.celebration}\n🎨 ${liturgicalInfo.seasonName}\n🎨 Cor: ${liturgicalInfo.color}\n\nAgora clique em "Criar Missa" para ver as sugestões de músicas!`)
      }, 300)

      console.log('Data selecionada - Tempo litúrgico detectado:', liturgicalInfo)
    }
  }

  const handleNewMass = async () => {
    if (!newMass.date || !newMass.title) {
      alert('Por favor, preencha os campos obrigatórios')
      return
    }

    // Obter dados litúrgicos automaticamente
    const selectedDate = new Date(newMass.date)
    const liturgicalInfo = getLiturgicalData(selectedDate)

    // Gerar sugestões de músicas
    const musicSuggestions = getCompleteMassSuggestions(liturgicalInfo)

    console.log('Nova missa criada:', {
      ...newMass,
      liturgicalInfo,
      suggestions: musicSuggestions
    })

    // Mostrar sugestões para o usuário
    setLiturgicalData(liturgicalInfo)
    setSuggestions(musicSuggestions)

    // Fechar modal atual e abrir modal de sugestões
    onClose()

    // Pequeno delay para melhor UX
    setTimeout(() => {
      setShowSuggestionsModal(true)
      alert(`🧠 IA DETECTOU:\n\n📅 ${liturgicalInfo.celebration}\n🎨 Tempo: ${liturgicalInfo.seasonName}\n🎵 ${Object.keys(musicSuggestions).length} categorias de músicas sugeridas!\n\nVeja o modal que abriu!`)
    }, 500)

    setNewMass({ title: '', date: '', time: '', liturgicalTime: 'ORDINARY' })
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Nova Missa - IA Litúrgica"
      size="md"
    >
      <div className="space-y-4">
        {/* Instruções da IA */}
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <h4 className="font-medium text-blue-800 mb-2 flex items-center gap-2">
            🧠 IA Ativa - Como Funciona:
          </h4>
          <ol className="text-sm text-blue-700 space-y-1">
            <li><strong>1.</strong> Selecione uma data → Sistema detecta tempo litúrgico automaticamente</li>
            <li><strong>2.</strong> Clique "Criar Missa" → IA gera sugestões de músicas inteligentes</li>
            <li><strong>3.</strong> Veja o modal de sugestões com repertório completo!</li>
          </ol>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Título da Celebração
          </label>
          <Input
            type="text"
            placeholder="Ex: 21º Domingo do Tempo Comum"
            value={newMass.title}
            onChange={(e) => setNewMass({...newMass, title: e.target.value})}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Data
            </label>
            <Input
              type="date"
              value={newMass.date}
              onChange={(e) => handleDateChange(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Horário
            </label>
            <Input
              type="time"
              value={newMass.time}
              onChange={(e) => setNewMass({...newMass, time: e.target.value})}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tempo Litúrgico
          </label>
          <Select
            value={newMass.liturgicalTime}
            onChange={(e) => setNewMass({...newMass, liturgicalTime: e.target.value})}
          >
            <option value="ORDINARY">Tempo Comum</option>
            <option value="ADVENT">Advento</option>
            <option value="CHRISTMAS">Natal</option>
            <option value="LENT">Quaresma</option>
            <option value="EASTER">Páscoa</option>
            <option value="SPECIAL">Especial</option>
          </Select>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleNewMass}>
            Criar Missa
          </Button>
        </div>
      </div>
    </Modal>
  )
}