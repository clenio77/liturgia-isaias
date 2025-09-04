# 🚀 SPRINT 1: FUNDAÇÃO SÓLIDA - IMPLEMENTAÇÃO DETALHADA

## 📅 **CRONOGRAMA: 2 SEMANAS**

**Data de Início:** Janeiro 2024  
**Data de Conclusão:** Fevereiro 2024  
**Objetivo:** Estabelecer base técnica robusta para produção

---

## 🎯 **OBJETIVOS DO SPRINT**

### ✅ **Entregáveis Principais**
- [ ] Sistema de testes automatizados (80% cobertura)
- [ ] Autenticação segura com NextAuth.js
- [ ] CI/CD completo com GitHub Actions
- [ ] Documentação técnica completa
- [ ] Monitoramento básico configurado

### 📊 **Métricas de Sucesso**
- **Cobertura de Testes:** 0% → 80%+
- **Vulnerabilidades:** 0 → 0
- **Performance Score:** 50 → 85+
- **Security Score:** 40 → 90+
- **Deploy Time:** Manual → <5min

---

## 📋 **SEMANA 1: INFRAESTRUTURA BASE**

### 🗓️ **DIA 1-2: CONFIGURAÇÃO DE TESTES**

#### **Tarefa 1.1: Configurar Jest + Testing Library**
```bash
# Instalar dependências
npm install --save-dev jest @testing-library/react @testing-library/jest-dom
npm install --save-dev @testing-library/user-event jest-environment-jsdom
npm install --save-dev @types/jest

# Criar jest.config.js
```

**Arquivo:** `jest.config.js`
```javascript
const nextJest = require('next/jest')

const createJestConfig = nextJest({
  dir: './',
})

const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapping: {
    '^@/(.*)$': '<rootDir>/$1',
  },
  collectCoverageFrom: [
    'app/**/*.{js,jsx,ts,tsx}',
    'components/**/*.{js,jsx,ts,tsx}',
    'lib/**/*.{js,jsx,ts,tsx}',
    '!**/*.d.ts',
    '!**/node_modules/**',
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
}

module.exports = createJestConfig(customJestConfig)
```

**Arquivo:** `jest.setup.js`
```javascript
import '@testing-library/jest-dom'

// Mock do localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}
global.localStorage = localStorageMock

// Mock do window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
})
```

#### **Tarefa 1.2: Criar Testes Unitários Básicos**

**Arquivo:** `__tests__/components/ui/button.test.tsx`
```typescript
import { render, screen, fireEvent } from '@testing-library/react'
import { Button } from '@/components/ui/button'

describe('Button Component', () => {
  it('renders correctly', () => {
    render(<Button>Test Button</Button>)
    expect(screen.getByText('Test Button')).toBeInTheDocument()
  })

  it('handles click events', () => {
    const handleClick = jest.fn()
    render(<Button onClick={handleClick}>Click Me</Button>)
    
    fireEvent.click(screen.getByText('Click Me'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('applies variant classes correctly', () => {
    render(<Button variant="destructive">Destructive</Button>)
    const button = screen.getByText('Destructive')
    expect(button).toHaveClass('bg-destructive')
  })
})
```

**Arquivo:** `__tests__/contexts/AuthContext.test.tsx`
```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { AuthProvider, useAuth } from '@/contexts/AuthContext'

const TestComponent = () => {
  const { login, user, isAuthenticated } = useAuth()
  
  return (
    <div>
      <span data-testid="auth-status">{isAuthenticated ? 'logged-in' : 'logged-out'}</span>
      <span data-testid="user-name">{user?.name || 'no-user'}</span>
      <button onClick={() => login('admin@liturgia.com', 'admin123')}>
        Login
      </button>
    </div>
  )
}

describe('AuthContext', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('provides authentication state', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )
    
    expect(screen.getByTestId('auth-status')).toHaveTextContent('logged-out')
  })

  it('handles successful login', async () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )
    
    fireEvent.click(screen.getByText('Login'))
    
    await waitFor(() => {
      expect(screen.getByTestId('auth-status')).toHaveTextContent('logged-in')
      expect(screen.getByTestId('user-name')).toHaveTextContent('Administrador do Sistema')
    })
  })
})
```

### 🗓️ **DIA 3-4: CONFIGURAÇÃO DE SEGURANÇA**

#### **Tarefa 1.3: Implementar NextAuth.js**

```bash
# Instalar NextAuth.js
npm install next-auth
npm install @auth/prisma-adapter
npm install prisma @prisma/client
```

**Arquivo:** `app/api/auth/[...nextauth]/route.ts`
```typescript
import NextAuth from 'next-auth'
import { PrismaAdapter } from '@auth/prisma-adapter'
import CredentialsProvider from 'next-auth/providers/credentials'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const handler = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email }
        })

        if (!user) {
          return null
        }

        const isPasswordValid = await bcrypt.compare(credentials.password, user.password)

        if (!isPasswordValid) {
          return null
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        }
      }
    })
  ],
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.role = token.role
      }
      return session
    }
  },
  pages: {
    signIn: '/login',
  },
})

export { handler as GET, handler as POST }
```

#### **Tarefa 1.4: Configurar Prisma Schema**

**Arquivo:** `prisma/schema.prisma`
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String
  password  String
  role      Role     @default(USER)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("users")
}

model Music {
  id                Int      @id @default(autoincrement())
  title             String
  composer          String
  category          String
  liturgicalSeason  String
  musicalKey        String
  tempo             String   @default("Moderado")
  difficulty        String   @default("Médio")
  audioUrl          String?
  sheetUrl          String?
  lyricsUrl         String?
  chordsUrl         String?
  duration          Int?
  uploadDate        DateTime @default(now())
  uploadedBy        String
  tags              String   @default("[]")
  notes             String?
  useEntrance       Boolean  @default(false)
  usePsalm          Boolean  @default(false)
  useAcclamation    Boolean  @default(false)
  useOffertory      Boolean  @default(false)
  useCommunion      Boolean  @default(false)
  useFinal          Boolean  @default(false)
  status            String   @default("pending")
  verified          Boolean  @default(false)
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt

  @@map("musics")
}

model Repertoire {
  id                    Int      @id @default(autoincrement())
  name                  String
  date                  DateTime
  liturgicalCelebration String
  liturgicalSeason      String
  entranceMusicId       Int?
  psalmMusicId          Int?
  acclamationMusicId    Int?
  offertoryMusicId      Int?
  communionMusicId      Int?
  finalMusicId          Int?
  notes                 String?
  createdBy             String
  createdAt             DateTime @default(now())
  updatedAt             DateTime @updatedAt

  @@map("repertoires")
}

enum Role {
  ADMIN
  USER
}
```

### 🗓️ **DIA 5: CONFIGURAÇÃO DE CI/CD**

#### **Tarefa 1.5: Configurar GitHub Actions**

**Arquivo:** `.github/workflows/ci.yml`
```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    services:
      postgres:
        image: postgres:14
        env:
          POSTGRES_PASSWORD: postgres
          POSTGRES_DB: liturgia_test
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 5432:5432

    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Setup environment
      run: |
        echo "DATABASE_URL=postgresql://postgres:postgres@localhost:5432/liturgia_test" >> .env.test
        echo "NEXTAUTH_SECRET=test-secret" >> .env.test
        echo "NEXTAUTH_URL=http://localhost:3000" >> .env.test
    
    - name: Run database migrations
      run: npx prisma migrate deploy --schema=./prisma/schema.prisma
    
    - name: Run linting
      run: npm run lint
    
    - name: Run type checking
      run: npm run type-check
    
    - name: Run tests
      run: npm run test:ci
      env:
        DATABASE_URL: postgresql://postgres:postgres@localhost:5432/liturgia_test
        NEXTAUTH_SECRET: test-secret
        NEXTAUTH_URL: http://localhost:3000
    
    - name: Upload coverage reports
      uses: codecov/codecov-action@v3
      with:
        file: ./coverage/lcov.info
        flags: unittests
        name: codecov-umbrella

  build:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Build application
      run: npm run build
    
    - name: Upload build artifacts
      uses: actions/upload-artifact@v3
      with:
        name: build-files
        path: .next/

  deploy:
    needs: build
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Download build artifacts
      uses: actions/download-artifact@v3
      with:
        name: build-files
        path: .next/
    
    - name: Deploy to Vercel
      uses: amondnet/vercel-action@v25
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
        vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
        vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
        vercel-args: '--prod'
```

---

## 📋 **SEMANA 2: QUALIDADE E MONITORAMENTO**

### 🗓️ **DIA 6-7: CONFIGURAÇÃO DE MONITORAMENTO**

#### **Tarefa 2.1: Configurar Sentry**

```bash
# Instalar Sentry
npm install @sentry/nextjs
```

**Arquivo:** `sentry.client.config.js`
```javascript
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
  debug: false,
});
```

**Arquivo:** `sentry.server.config.js`
```javascript
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 1.0,
  debug: false,
});
```

#### **Tarefa 2.2: Configurar Web Vitals**

**Arquivo:** `lib/web-vitals.ts`
```typescript
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals'

function sendToAnalytics(metric: any) {
  // Enviar para Google Analytics ou outro serviço
  console.log(metric)
}

export function reportWebVitals() {
  getCLS(sendToAnalytics)
  getFID(sendToAnalytics)
  getFCP(sendToAnalytics)
  getLCP(sendToAnalytics)
  getTTFB(sendToAnalytics)
}
```

### 🗓️ **DIA 8-9: DOCUMENTAÇÃO TÉCNICA**

#### **Tarefa 2.3: Criar Documentação API**

**Arquivo:** `docs/API.md`
```markdown
# API Documentation - Liturgia Isaías

## Authentication

All API endpoints require authentication using NextAuth.js.

### Headers
```
Authorization: Bearer <token>
Content-Type: application/json
```

## Endpoints

### GET /api/musics
List all musics with optional filtering.

**Query Parameters:**
- `q` (string): Search query
- `category` (string): Filter by category
- `season` (string): Filter by liturgical season

**Response:**
```json
{
  "success": true,
  "musics": [
    {
      "id": 1,
      "title": "Ave Maria",
      "composer": "Franz Schubert",
      "category": "Entrada",
      "liturgicalSeason": "Todos",
      "musicalKey": "C",
      "tempo": "Moderado",
      "difficulty": "Médio"
    }
  ],
  "count": 1
}
```

### POST /api/musics
Create a new music.

**Request Body:**
```json
{
  "title": "Ave Maria",
  "composer": "Franz Schubert",
  "category": "Entrada",
  "liturgicalSeason": "Todos",
  "key": "C",
  "audioUrl": "https://example.com/audio.mp3",
  "sheetUrl": "https://example.com/sheet.pdf",
  "tags": ["clássico", "entrada"],
  "notes": "Música tradicional"
}
```

**Response:**
```json
{
  "success": true,
  "musicId": 1,
  "message": "Música adicionada com sucesso"
}
```
```

### 🗓️ **DIA 10: TESTES E2E**

#### **Tarefa 2.4: Configurar Playwright**

```bash
# Instalar Playwright
npm install --save-dev @playwright/test
npx playwright install
```

**Arquivo:** `playwright.config.ts`
```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
```

**Arquivo:** `tests/e2e/auth.spec.ts`
```typescript
import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('should login successfully', async ({ page }) => {
    await page.goto('/login');
    
    await page.fill('[data-testid="email-input"]', 'admin@liturgia.com');
    await page.fill('[data-testid="password-input"]', 'admin123');
    await page.click('[data-testid="login-button"]');
    
    await expect(page).toHaveURL('/');
    await expect(page.locator('[data-testid="user-name"]')).toContainText('Administrador');
  });

  test('should show error for invalid credentials', async ({ page }) => {
    await page.goto('/login');
    
    await page.fill('[data-testid="email-input"]', 'invalid@email.com');
    await page.fill('[data-testid="password-input"]', 'wrongpassword');
    await page.click('[data-testid="login-button"]');
    
    await expect(page.locator('[data-testid="error-message"]')).toBeVisible();
  });
});
```

---

## 📊 **MÉTRICAS DE PROGRESSO**

### 📈 **Dashboard de Progresso**

| Métrica | Início | Meta | Atual | Status |
|---------|--------|------|-------|--------|
| **Cobertura de Testes** | 0% | 80% | 0% | 🚧 Em andamento |
| **Vulnerabilidades** | 0 | 0 | 0 | ✅ Concluído |
| **Performance Score** | 50 | 85 | 50 | 🚧 Em andamento |
| **Security Score** | 40 | 90 | 40 | 🚧 Em andamento |
| **Deploy Time** | Manual | <5min | Manual | 🚧 Em andamento |

### 🎯 **Checklist de Conclusão**

#### **Infraestrutura**
- [ ] Jest configurado e funcionando
- [ ] Testes unitários implementados
- [ ] NextAuth.js configurado
- [ ] Prisma schema criado
- [ ] GitHub Actions configurado

#### **Qualidade**
- [ ] Cobertura de testes >80%
- [ ] Sentry configurado
- [ ] Web Vitals implementado
- [ ] Documentação API criada
- [ ] Testes E2E funcionando

#### **Segurança**
- [ ] Autenticação JWT implementada
- [ ] Validação de dados configurada
- [ ] Headers de segurança ativos
- [ ] Rate limiting configurado
- [ ] Vulnerabilidades zeradas

---

## 🚀 **PRÓXIMOS PASSOS**

### 📋 **Após Sprint 1**
1. **Sprint 2**: Funcionalidades Core (3 semanas)
2. **Sprint 3**: Recursos Avançados (2 semanas)
3. **Sprint 4**: Produção e Monitoramento (1 semana)

### 🎯 **Resultados Esperados**
- ✅ Base técnica sólida estabelecida
- ✅ Qualidade de código garantida
- ✅ Segurança implementada
- ✅ Deploy automatizado
- ✅ Monitoramento ativo

---

*Sprint 1 - Fundação Sólida*  
*Timeline: 2 semanas*  
*Status: Em andamento*
