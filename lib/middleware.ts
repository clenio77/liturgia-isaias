// Middleware de Performance para APIs
// Monitora tempo de resposta e performance

import { NextRequest, NextResponse } from 'next/server';
import { logger } from './logger';

export function performanceMiddleware(handler: Function) {
  return async (request: NextRequest, ...args: any[]) => {
    const startTime = Date.now();
    const method = request.method;
    const url = request.url;
    
    try {
      // Executar handler original
      const response = await handler(request, ...args);
      
      // Calcular duração
      const duration = Date.now() - startTime;
      
      // Log de performance
      logger.api(method, url, response.status, duration);
      
      // Adicionar headers de performance
      response.headers.set('X-Response-Time', `${duration}ms`);
      response.headers.set('X-Cache-Status', 'MISS'); // Será atualizado pelo cache
      
      return response;
      
    } catch (error) {
      const duration = Date.now() - startTime;
      logger.error('API', `Error in ${method} ${url}`, error);
      
      return NextResponse.json(
        { error: 'Internal Server Error', duration: `${duration}ms` },
        { status: 500 }
      );
    }
  };
}

// Middleware para cache de resposta
export function cacheMiddleware(handler: Function, ttl: number = 3600000) {
  return async (request: NextRequest, ...args: any[]) => {
    const url = request.url;
    const cacheKey = `api:${url}`;
    
    // Verificar cache
    const cached = await getCachedResponse(cacheKey);
    if (cached) {
      const response = NextResponse.json(cached.data);
      response.headers.set('X-Cache-Status', 'HIT');
      response.headers.set('X-Cache-TTL', `${ttl}ms`);
      return response;
    }
    
    // Executar handler
    const response = await handler(request, ...args);
    
    // Cachear resposta se for sucesso
    if (response.status === 200) {
      const data = await response.clone().json();
      await setCachedResponse(cacheKey, data, ttl);
    }
    
    return response;
  };
}

// Funções auxiliares para cache
async function getCachedResponse(key: string): Promise<any | null> {
  // Implementação simples - em produção usar Redis
  return null;
}

async function setCachedResponse(key: string, data: any, ttl: number): Promise<void> {
  // Implementação simples - em produção usar Redis
  console.log(`💾 Caching response for ${key}`);
}
