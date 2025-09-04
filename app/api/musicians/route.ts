import { NextResponse } from 'next/server';

// Dados de exemplo de músicos (em produção viriam do banco)
const musicians = [
  {
    id: '1',
    name: 'João Silva',
    instruments: ['Violão', 'Vocal'],
    skillLevel: 'advanced',
    availability: {
      'segunda': ['19:00', '20:00'],
      'terça': ['19:00', '20:00'],
      'quarta': ['19:00', '20:00'],
      'quinta': ['19:00', '20:00'],
      'sexta': ['19:00', '20:00'],
      'sábado': ['14:00', '15:00'],
      'domingo': ['07:00', '08:00']
    },
    contactInfo: {
      email: 'joao@email.com',
      phone: '(11) 99999-9999'
    }
  },
  {
    id: '2',
    name: 'Maria Santos',
    instruments: ['Piano', 'Vocal'],
    skillLevel: 'intermediate',
    availability: {
      'segunda': ['19:00', '20:00'],
      'terça': ['19:00', '20:00'],
      'quarta': ['19:00', '20:00'],
      'quinta': ['19:00', '20:00'],
      'sexta': ['19:00', '20:00'],
      'sábado': ['14:00', '15:00'],
      'domingo': ['07:00', '08:00']
    },
    contactInfo: {
      email: 'maria@email.com',
      phone: '(11) 88888-8888'
    }
  },
  {
    id: '3',
    name: 'Pedro Costa',
    instruments: ['Violão', 'Baixo'],
    skillLevel: 'beginner',
    availability: {
      'segunda': ['19:00', '20:00'],
      'terça': ['19:00', '20:00'],
      'quarta': ['19:00', '20:00'],
      'quinta': ['19:00', '20:00'],
      'sexta': ['19:00', '20:00'],
      'sábado': ['14:00', '15:00'],
      'domingo': ['07:00', '08:00']
    },
    contactInfo: {
      email: 'pedro@email.com',
      phone: '(11) 77777-7777'
    }
  }
];

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      musicians,
      count: musicians.length
    });
  } catch (error) {
    console.error('Erro ao buscar músicos:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
