// Sistema de Cache Otimizado para Leituras Litúrgicas
// Melhora performance e reduz requisições desnecessárias

interface CacheEntry {
  data: any;
  timestamp: number;
  ttl: number; // Time to live em milissegundos
}

class LiturgicalCache {
  private cache = new Map<string, CacheEntry>();
  private readonly DEFAULT_TTL = 24 * 60 * 60 * 1000; // 24 horas

  set(key: string, data: any, ttl: number = this.DEFAULT_TTL): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl
    });
    
    // Log de cache para debug
    console.log(`💾 Cache SET: ${key} (TTL: ${ttl}ms)`);
  }

  get(key: string): any | null {
    const entry = this.cache.get(key);
    
    if (!entry) {
      console.log(`❌ Cache MISS: ${key}`);
      return null;
    }

    const isExpired = Date.now() - entry.timestamp > entry.ttl;
    
    if (isExpired) {
      console.log(`⏰ Cache EXPIRED: ${key}`);
      this.cache.delete(key);
      return null;
    }

    console.log(`✅ Cache HIT: ${key}`);
    return entry.data;
  }

  clear(): void {
    this.cache.clear();
    console.log('🗑️ Cache CLEARED');
  }

  size(): number {
    return this.cache.size;
  }

  // Limpar entradas expiradas
  cleanup(): void {
    const now = Date.now();
    let cleaned = 0;
    
    for (const [key, entry] of this.cache.entries()) {
      if (now - entry.timestamp > entry.ttl) {
        this.cache.delete(key);
        cleaned++;
      }
    }
    
    if (cleaned > 0) {
      console.log(`🧹 Cache CLEANUP: ${cleaned} entradas removidas`);
    }
  }
}

// Instância global do cache
export const liturgicalCache = new LiturgicalCache();

// Limpar cache periodicamente (a cada 1 hora)
setInterval(() => {
  liturgicalCache.cleanup();
}, 60 * 60 * 1000);
