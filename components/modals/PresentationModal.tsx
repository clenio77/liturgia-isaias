import { Button } from '@/components/ui/button'
import { Modal } from '@/components/ui/modal'

interface PresentationModalProps {
  isOpen: boolean
  onClose: () => void
}

export function PresentationModal({ isOpen, onClose }: PresentationModalProps) {

  const handlePresentation = () => {
    console.log('Iniciando modo apresentação')
    // Aqui você redirecionaria para a página de apresentação
    window.open('/apresentacao', '_blank')
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Modo Apresentação"
      size="md"
    >
      <div className="space-y-4">
        <p className="text-gray-600">
          O modo apresentação abrirá uma nova janela otimizada para projeção durante a missa.
        </p>

        <div className="bg-yellow-50 p-4 rounded-lg">
          <h4 className="font-medium text-yellow-800 mb-2">Dicas:</h4>
          <ul className="text-sm text-yellow-700 space-y-1">
            <li>• Use F11 para tela cheia</li>
            <li>• Conecte o projetor antes de iniciar</li>
            <li>• Teste o áudio previamente</li>
          </ul>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handlePresentation}>
            Iniciar Apresentação
          </Button>
        </div>
      </div>
    </Modal>
  )
}