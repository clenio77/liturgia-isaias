import { NextResponse } from 'next/server';
import { liturgicalCache } from '@/lib/liturgical-cache';
import { logger } from '@/lib/logger';

export async function GET() {
  const startTime = Date.now();
  
  try {
    // Coletar métricas do sistema
    const metrics = {
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      cache: {
        size: liturgicalCache.size(),
        entries: Array.from(liturgicalCache['cache'].entries()).map(([key, entry]) => ({
          key,
          age: Date.now() - entry.timestamp,
          ttl: entry.ttl
        }))
      },
      environment: {
        nodeEnv: process.env.NODE_ENV,
        version: process.version
      }
    };

    const duration = Date.now() - startTime;
    logger.info('STATUS', `Status check completed in ${duration}ms`);

    return NextResponse.json({
      status: 'healthy',
      message: 'Sistema funcionando normalmente',
      metrics,
      duration: `${duration}ms`
    });

  } catch (error) {
    const duration = Date.now() - startTime;
    logger.error('STATUS', 'Erro ao verificar status do sistema', error);
    
    return NextResponse.json({
      status: 'error',
      message: 'Erro ao verificar status do sistema',
      error: error instanceof Error ? error.message : 'Unknown error',
      duration: `${duration}ms`
    }, { status: 500 });
  }
}
