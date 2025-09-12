import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Modal } from '@/components/ui/modal'
import { Input } from '@/components/ui/input'
import { uploadFile, validateFile } from '@/lib/upload-service'

interface UploadModalProps {
  isOpen: boolean
  onClose: () => void
}

export function UploadModal({ isOpen, onClose }: UploadModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Upload de Música"
      size="md"
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Selecionar Arquivo
          </label>
          <Input
            type="file"
            accept=".pdf,.mp3,.wav,.jpg,.png"
          />
          <p className="text-xs text-gray-500 mt-1">
            Formatos aceitos: PDF (partituras), MP3/WAV (áudios), JPG/PNG (imagens)
          </p>
        </div>
      </div>
    </Modal>
  )
}