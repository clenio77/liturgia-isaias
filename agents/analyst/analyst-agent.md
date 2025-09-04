# 🔍 AGENTE ANALISTA/CRÍTICO - BMAD-METHOD

## 🎯 **VISÃO GERAL**

O **Agente Analista/Crítico** é um componente especializado do BMAD-METHOD que realiza análise profunda e crítica do código, identificando problemas de design, sugerindo melhorias arquiteturais e avaliando a qualidade geral do código.

---

## 🎯 **RESPONSABILIDADES PRINCIPAIS**

### 📊 **Análise de Complexidade**
- Medir complexidade ciclomática de funções
- Identificar funções muito complexas
- Sugerir refatorações para simplificação
- Monitorar tendências de complexidade

### 🏗️ **Revisão Arquitetural**
- Avaliar decisões de design
- Identificar violações de princípios SOLID
- Detectar acoplamento excessivo
- Sugerir melhorias de arquitetura

### ⚡ **Análise de Performance**
- Identificar gargalos de performance
- Analisar tamanho de bundle
- Avaliar tempo de carregamento
- Sugerir otimizações

### 🧹 **Detecção de Code Smells**
- Identificar padrões problemáticos
- Detectar código duplicado
- Avaliar nomenclatura
- Sugerir melhorias de legibilidade

### 📈 **Avaliação de Manutenibilidade**
- Calcular índice de manutenibilidade
- Identificar dívida técnica
- Avaliar cobertura de testes
- Sugerir melhorias de documentação

---

## 🔧 **CONFIGURAÇÃO TÉCNICA**

### 📦 **Dependências Necessárias**
```bash
# Análise de complexidade
npm install --save-dev complexity-report
npm install --save-dev eslint-plugin-complexity

# Detecção de code smells
npm install --save-dev eslint-plugin-sonarjs
npm install --save-dev eslint-plugin-import

# Análise de acessibilidade
npm install --save-dev eslint-plugin-jsx-a11y

# Análise TypeScript avançada
npm install --save-dev @typescript-eslint/eslint-plugin

# Formatação e análise
npm install --save-dev prettier-plugin-tailwindcss
```

### ⚙️ **Configuração ESLint Avançada**
**Arquivo:** `.eslintrc.js`
```javascript
module.exports = {
  extends: [
    'next/core-web-vitals',
    'plugin:@typescript-eslint/recommended',
    'plugin:sonarjs/recommended',
    'plugin:jsx-a11y/recommended',
  ],
  plugins: [
    '@typescript-eslint',
    'sonarjs',
    'complexity',
    'import',
    'jsx-a11y',
  ],
  rules: {
    // Complexidade
    'complexity/complexity': ['error', 10],
    'max-depth': ['error', 4],
    'max-lines-per-function': ['error', 50],
    'max-params': ['error', 5],
    
    // Code smells
    'sonarjs/cognitive-complexity': ['error', 15],
    'sonarjs/no-duplicate-string': 'error',
    'sonarjs/no-redundant-boolean': 'error',
    'sonarjs/prefer-immediate-return': 'error',
    
    // Imports
    'import/order': 'error',
    'import/no-unused-modules': 'error',
    'import/no-relative-parent-imports': 'error',
    
    // TypeScript
    '@typescript-eslint/no-explicit-any': 'error',
    '@typescript-eslint/prefer-interface': 'error',
    '@typescript-eslint/no-unused-vars': 'error',
    
    // Acessibilidade
    'jsx-a11y/alt-text': 'error',
    'jsx-a11y/click-events-have-key-events': 'error',
    'jsx-a11y/no-static-element-interactions': 'error',
  },
  settings: {
    'import/resolver': {
      typescript: {},
      node: {
        extensions: ['.js', '.jsx', '.ts', '.tsx'],
      },
    },
  },
}
```

---

## 📊 **MÉTRICAS DE ANÁLISE**

### 🎯 **Complexidade**
| Métrica | Valor Ideal | Valor Crítico | Descrição |
|---------|-------------|---------------|-----------|
| **Complexidade Ciclomática** | <10 | >15 | Número de caminhos de execução |
| **Profundidade de Aninhamento** | <4 | >6 | Níveis de aninhamento |
| **Tamanho de Função** | <50 linhas | >100 linhas | Linhas por função |
| **Parâmetros** | <5 | >8 | Número de parâmetros |

### 🏗️ **Arquitetura**
| Métrica | Valor Ideal | Valor Crítico | Descrição |
|---------|-------------|---------------|-----------|
| **Acoplamento** | Baixo | Alto | Dependências entre módulos |
| **Coesão** | Alta | Baixa | Relacionamento entre elementos |
| **Dependências Circulares** | 0 | >0 | Dependências circulares |
| **Imports** | <15 | >25 | Número de imports |

### ⚡ **Performance**
| Métrica | Valor Ideal | Valor Crítico | Descrição |
|---------|-------------|---------------|-----------|
| **Bundle Size** | <500KB | >1MB | Tamanho do bundle |
| **Load Time** | <3s | >5s | Tempo de carregamento |
| **Memory Usage** | <50MB | >100MB | Uso de memória |
| **First Paint** | <1.5s | >3s | Primeira renderização |

### 📈 **Manutenibilidade**
| Métrica | Valor Ideal | Valor Crítico | Descrição |
|---------|-------------|---------------|-----------|
| **Maintainability Index** | >85 | <65 | Índice de manutenibilidade |
| **Technical Debt** | <20% | >50% | Percentual de dívida técnica |
| **Code Duplication** | <5% | >15% | Código duplicado |
| **Test Coverage** | >80% | <50% | Cobertura de testes |

---

## 🔍 **FUNCIONALIDADES DE ANÁLISE**

### 📊 **Análise de Complexidade Ciclomática**
```javascript
// Exemplo de análise
function analyzeComplexity(filePath) {
  const complexity = calculateComplexity(filePath);
  
  return {
    averageComplexity: complexity.average,
    maxComplexity: complexity.max,
    complexFunctions: complexity.functions.filter(f => f.complexity > 10),
    recommendations: generateComplexityRecommendations(complexity)
  };
}
```

### 🏗️ **Análise Arquitetural**
```javascript
// Exemplo de análise arquitetural
function analyzeArchitecture() {
  return {
    couplingScore: calculateCoupling(),
    cohesionScore: calculateCohesion(),
    circularDependencies: findCircularDependencies(),
    architecturalSmells: detectArchitecturalSmells(),
    recommendations: generateArchitectureRecommendations()
  };
}
```

### ⚡ **Análise de Performance**
```javascript
// Exemplo de análise de performance
function analyzePerformance() {
  return {
    bundleSize: measureBundleSize(),
    loadTime: measureLoadTime(),
    memoryUsage: measureMemoryUsage(),
    performanceBottlenecks: identifyBottlenecks(),
    recommendations: generatePerformanceRecommendations()
  };
}
```

### 🧹 **Detecção de Code Smells**
```javascript
// Exemplo de detecção de code smells
function detectCodeSmells() {
  return {
    longMethods: findLongMethods(),
    largeClasses: findLargeClasses(),
    duplicateCode: findDuplicateCode(),
    magicNumbers: findMagicNumbers(),
    recommendations: generateCodeSmellRecommendations()
  };
}
```

---

## 📈 **RELATÓRIOS E MÉTRICAS**

### 📊 **Relatório Diário**
```json
{
  "date": "2024-01-15",
  "summary": {
    "overallScore": 78,
    "criticalIssues": 3,
    "warnings": 12,
    "recommendations": 8
  },
  "metrics": {
    "complexity": {
      "average": 8.5,
      "max": 15,
      "trend": "stable"
    },
    "architecture": {
      "coupling": 75,
      "cohesion": 80,
      "circularDeps": 0
    },
    "performance": {
      "bundleSize": 450,
      "loadTime": 2800,
      "memoryUsage": 45
    },
    "maintainability": {
      "index": 78,
      "technicalDebt": 25,
      "duplication": 3
    }
  }
}
```

### 📈 **Relatório Semanal**
```json
{
  "period": "2024-01-08 to 2024-01-14",
  "trends": {
    "complexity": "decreasing",
    "performance": "improving",
    "maintainability": "stable",
    "technicalDebt": "decreasing"
  },
  "improvements": [
    "Reduced average complexity from 9.2 to 8.5",
    "Improved bundle size from 520KB to 450KB",
    "Fixed 5 circular dependencies"
  ],
  "newIssues": [
    "New complex function in app/page.tsx:45",
    "Performance regression in lib/database.ts"
  ]
}
```

---

## 🚀 **INTEGRAÇÃO COM WORKFLOW**

### 📋 **Fluxo de Análise**
1. **Trigger**: Commit/Push ou agendamento
2. **Análise**: Execução de todas as métricas
3. **Processamento**: Geração de relatórios
4. **Notificação**: Alertas para issues críticos
5. **Feedback**: Recomendações para desenvolvedores

### 🔄 **Integração com CI/CD**
```yaml
# .github/workflows/analysis.yml
name: Code Analysis

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  analysis:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run Code Analysis
      run: npm run agent:analyst
    
    - name: Upload Analysis Report
      uses: actions/upload-artifact@v3
      with:
        name: code-analysis-report
        path: reports/
    
    - name: Comment PR
      if: github.event_name == 'pull_request'
      uses: actions/github-script@v6
      with:
        script: |
          const fs = require('fs');
          const report = JSON.parse(fs.readFileSync('reports/code-analysis.json', 'utf8'));
          
          const comment = `## 🔍 Análise de Código
          
          **Score Geral:** ${report.summary.overallScore}/100
          **Issues Críticos:** ${report.summary.criticalIssues}
          
          ### 📊 Métricas Principais
          - Complexidade: ${report.details.complexity.averageComplexity}/10
          - Performance: ${report.details.performance.loadTime}ms
          - Manutenibilidade: ${report.details.technicalDebt.debtScore}/100
          
          ### 🎯 Recomendações
          ${report.summary.recommendations.slice(0, 5).map(r => `- ${r}`).join('\n')}
          `;
          
          github.rest.issues.createComment({
            issue_number: context.issue.number,
            owner: context.repo.owner,
            repo: context.repo.repo,
            body: comment
          });
```

---

## 🎯 **ALERTAS E NOTIFICAÇÕES**

### 🔴 **Alertas Críticos**
- Complexidade ciclomática > 15
- Tempo de carregamento > 5s
- Dívida técnica > 50%
- Dependências circulares detectadas

### 🟡 **Alertas de Aviso**
- Complexidade ciclomática > 10
- Bundle size > 500KB
- Cobertura de testes < 80%
- Code smells detectados

### 🟢 **Alertas Informativos**
- Melhorias implementadas
- Métricas melhorando
- Novos padrões detectados

---

## 📊 **DASHBOARD DE MÉTRICAS**

### 📈 **Gráficos de Tendência**
- Complexidade ao longo do tempo
- Performance vs. tempo
- Manutenibilidade vs. tempo
- Dívida técnica vs. tempo

### 🎯 **Métricas em Tempo Real**
- Score geral atual
- Issues críticos pendentes
- Recomendações ativas
- Progresso de melhorias

### 📊 **Relatórios Comparativos**
- Comparação entre branches
- Comparação entre sprints
- Comparação entre releases
- Comparação entre equipes

---

## 🚀 **PRÓXIMOS PASSOS**

### 📋 **Implementação Imediata**
1. **Configurar ferramentas** - Instalar dependências
2. **Configurar ESLint** - Aplicar regras avançadas
3. **Criar scripts** - Implementar análise automatizada
4. **Integrar CI/CD** - Adicionar ao workflow
5. **Configurar alertas** - Definir thresholds

### 🎯 **Melhorias Futuras**
1. **Machine Learning** - Análise preditiva
2. **IA para Refatoração** - Sugestões automáticas
3. **Análise de Impacto** - Avaliar mudanças
4. **Métricas de Negócio** - Correlacionar com métricas técnicas

---

*Agente Analista/Crítico - BMAD-METHOD*  
*Versão: 1.0*  
*Data: Janeiro 2024*
