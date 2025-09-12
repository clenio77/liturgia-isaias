export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { createMassPreparationWorkflow } from '@/lib/music-workflow';
import { getCompleteReadingsFromDatabase } from '@/lib/complete-readings-database';

// Dados de exemplo de músicos (em produção viriam do banco)
const musicians = [
  {
    id: '1',
    name: 'João Silva',
    instruments: ['Violão', 'Vocal'],
    skillLevel: 'advanced' as const,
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
    skillLevel: 'intermediate' as const,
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
    skillLevel: 'beginner' as const,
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

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const date = searchParams.get('date');

    if (!date) {
      return NextResponse.json(
        { error: 'Data é obrigatória' },
        { status: 400 }
      );
    }

    // Buscar leituras diretamente do banco de dados
    const readings = getCompleteReadingsFromDatabase(date);
    
    if (!readings) {
      // Se não encontrar leituras específicas, criar leituras padrão
      const defaultReadings = {
        date: date,
        liturgicalDate: 'Dia de Semana',
        season: 'Tempo Comum',
        celebration: 'Dia de Semana',
        color: 'verde',
        readings: [
          {
            reference: '1Cor 2,10b-16',
            title: 'Primeira Leitura',
            text: 'O Espírito penetra tudo, até mesmo as profundezas de Deus...',
            type: 'first'
          },
          {
            reference: 'Sl 118(119),97.98.99.100.101.102 (R. 97a)',
            title: 'Salmo Responsorial',
            text: 'R. Como amo a vossa lei, Senhor!...',
            type: 'psalm'
          },
          {
            reference: 'Lc 4,16-30',
            title: 'Evangelho',
            text: 'Jesus veio a Nazaré, onde tinha sido criado...',
            type: 'gospel'
          }
        ]
      };

      // Criar workflow com leituras padrão
      const workflow = await createMassPreparationWorkflow(date, defaultReadings, musicians);

      return NextResponse.json({
        success: true,
        workflow,
        musicians,
        message: 'Usando leituras padrão para esta data'
      });
    }

    // Criar workflow com leituras encontradas
    const workflow = await createMassPreparationWorkflow(date, readings, musicians);

    return NextResponse.json({
      success: true,
      workflow,
      musicians
    });

  } catch (error) {
    console.error('Erro ao criar workflow:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
