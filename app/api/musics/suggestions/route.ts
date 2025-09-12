export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';

// Dados de exemplo de sugestões (em produção viriam do banco)
const suggestions = [
  {
    id: '1',
    theme: 'Louvor',
    category: 'entrada',
    suggestions: [
      'Vem, Espírito Santo',
      'Cantai ao Senhor',
      'Alegrai-vos no Senhor'
    ]
  },
  {
    id: '2',
    theme: 'Gratidão',
    category: 'salmo',
    suggestions: [
      'Salmo 33',
      'Salmo 100',
      'Salmo 118'
    ]
  },
  {
    id: '3',
    theme: 'Oferta',
    category: 'ofertório',
    suggestions: [
      'Recebe, ó Deus',
      'Ofertório da Paz',
      'Entrego a Ti'
    ]
  },
  {
    id: '4',
    theme: 'Eucaristia',
    category: 'comunhão',
    suggestions: [
      'Eu sou o pão da vida',
      'Pão da Vida',
      'Comunhão com Cristo'
    ]
  },
  {
    id: '5',
    theme: 'Paz',
    category: 'saída',
    suggestions: [
      'Ide em paz',
      'A paz do Senhor',
      'Bênção final'
    ]
  }
];

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const date = searchParams.get('date');
    const category = searchParams.get('category');

    // Filtrar sugestões baseado na categoria se fornecida
    let filteredSuggestions = suggestions;
    if (category && category !== 'all') {
      filteredSuggestions = suggestions.filter(s => s.category === category);
    }

    return NextResponse.json({
      success: true,
      suggestions: filteredSuggestions,
      count: filteredSuggestions.length
    });
  } catch (error) {
    console.error('Erro ao buscar sugestões:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
