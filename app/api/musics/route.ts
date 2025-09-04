import { NextRequest, NextResponse } from 'next/server';
import { getDatabase, addMusicToDatabase } from '@/lib/database';

// GET - Listar todas as músicas ou buscar
export async function GET(request: NextRequest) {
  try {
    console.log('🔍 Iniciando busca de músicas...');
    
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const category = searchParams.get('category');
    const season = searchParams.get('season');
    
    console.log('📋 Parâmetros:', { query, category, season });
    
    const db = getDatabase();
    console.log('✅ Banco obtido com sucesso');
    
    let musics;
    
    if (query) {
      console.log('🔍 Buscando por query:', query);
      musics = db.searchMusics(query);
    } else if (category) {
      console.log('📂 Buscando por categoria:', category);
      musics = db.getMusicsByCategory(category);
    } else if (season) {
      console.log('🌱 Buscando por temporada:', season);
      musics = db.getMusicsBySeason(season);
    } else {
      console.log('📋 Buscando todas as músicas');
      musics = db.getAllMusics();
    }
    
    console.log(`🎵 Encontradas ${musics.length} músicas`);
    
    // Converter tags de string JSON para array
    const processedMusics = musics.map(music => ({
      ...music,
      tags: JSON.parse(music.tags || '[]')
    }));
    
    console.log('✅ Processamento concluído');
    
    return NextResponse.json({
      success: true,
      musics: processedMusics,
      count: processedMusics.length
    });
    
  } catch (error) {
    console.error('❌ Erro ao buscar músicas:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Erro interno do servidor',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

// POST - Adicionar nova música
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validar dados obrigatórios
    const { title, composer, category, liturgicalSeason, key } = body;
    
    if (!title || !composer || !category || !liturgicalSeason || !key) {
      return NextResponse.json(
        { success: false, error: 'Dados obrigatórios faltando' },
        { status: 400 }
      );
    }
    
    // Adicionar música ao banco
    const musicId = await addMusicToDatabase({
      title,
      composer,
      category,
      liturgicalSeason,
      key,
      audioUrl: body.audioUrl,
      sheetUrl: body.sheetUrl,
      lyricsUrl: body.lyricsUrl,
      chordsUrl: body.chordsUrl,
      tags: body.tags || [],
      notes: body.notes,
      liturgicalUse: body.liturgicalUse || {}
    });
    
    return NextResponse.json({
      success: true,
      musicId,
      message: 'Música adicionada com sucesso'
    });
    
  } catch (error) {
    console.error('Erro ao adicionar música:', error);
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
