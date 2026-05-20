# BlogApp — Postech Fase 4 · Tech Challenge

Front-end mobile em **React Native (Expo)** para a aplicação de blogging educacional. Consome a API REST desenvolvida nas fases anteriores.

---

## Setup Inicial

### Pré-requisitos

| Ferramenta | Versão mínima |
|---|---|
| Node.js | 18+ |
| npm | 9+ |
| Expo CLI | `npm install -g expo-cli` |
| Expo Go (celular) | App Store / Google Play |

### Instalação

```bash
cd tech-challenge-4-dominick
npm install
```

### Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
EXPO_PUBLIC_API_URL=http://SEU_IP_LOCAL:3000
```

> Em dispositivo físico, use o IP da sua máquina na rede local. Não use `localhost`.
> Para descobrir o IP: `ipconfig` (Windows) ou `ifconfig` (Mac/Linux).

### Executar

```bash
# Expo Go (escanear QR com o celular)
npm start

# Emulador Android
npm run android

# Simulador iOS (apenas macOS)
npm run ios
```

---

## Arquitetura da Aplicação

### Stack tecnológico

| Camada | Tecnologia |
|---|---|
| Framework | React Native 0.74 + Expo SDK 51 |
| Linguagem | TypeScript |
| Navegação | React Navigation v6 (native-stack + bottom-tabs) |
| Estado global | Context API + useReducer |
| HTTP | Axios com interceptors JWT automáticos |
| Auth storage | expo-secure-store (keychain nativo) |
| Formulários | React Hook Form + Yup |
| Fontes | Plus Jakarta Sans + Fredoka (via @expo-google-fonts) |
| Ícones | @expo/vector-icons (Ionicons) |

### Estrutura de diretórios

```
src/
├── api/            # Clientes HTTP por entidade (auth, posts, teachers, students)
├── components/     # 14 componentes reutilizáveis
├── context/        # AuthContext + SnackbarContext
├── navigation/     # RootNavigator, PublicStack, AppTabs, PostsStack, AdminStack
├── screens/        # 12 telas organizadas por domínio
│   ├── auth/
│   ├── posts/
│   └── admin/
│       ├── teachers/
│       └── students/
├── theme/          # Tokens de design (cores, tipografia, espaçamento)
└── types/          # Interfaces TypeScript (Post, Teacher, Student, AuthUser)
```

### Fluxo de navegação

```
App.tsx
└── NavigationContainer
    └── RootNavigator
        ├── PublicStack (não autenticado)
        │   ├── LoginScreen        — autenticação de professores
        │   ├── PostListScreen     — lista pública de posts
        │   └── PostDetailScreen   — leitura de post
        │
        └── AppTabs (autenticado como teacher)
            ├── Posts Tab → PostsStack
            │   ├── PostListScreen
            │   ├── PostDetailScreen
            │   ├── PostCreateScreen
            │   └── PostEditScreen
            └── Admin Tab → AdminStack
                ├── AdminDashboardScreen
                ├── AdminPostDetail / AdminPostEdit
                ├── TeacherListScreen
                ├── TeacherCreateScreen
                ├── TeacherEditScreen
                ├── StudentListScreen
                ├── StudentCreateScreen
                └── StudentEditScreen
```

### Autenticação

1. Token JWT recebido no login é armazenado via `expo-secure-store` (criptografado no keychain do SO)
2. O interceptor do Axios injeta o token em **toda** requisição autenticada automaticamente
3. Interceptor de resposta detecta `401` e faz logout automático + limpa o storage
4. `RootNavigator` redireciona para `PublicStack` ou `AppTabs` com base no estado do `AuthContext`
5. Alunos podem navegar como guest (sem login) — apenas leitura

### Permissões por perfil

| Funcionalidade | Aluno | Professor |
|---|---|---|
| Listar e ler posts | ✅ | ✅ |
| Buscar posts | ✅ | ✅ |
| Criar post | ❌ | ✅ |
| Editar post | ❌ | ✅ |
| Excluir post | ❌ | ✅ |
| CRUD de professores | ❌ | ✅ |
| CRUD de alunos | ❌ | ✅ |
| Aba Admin | ❌ | ✅ |

---

## Endpoints REST consumidos

| Método | Path | Auth | Descrição |
|---|---|---|---|
| POST | `/auth/login` | Não | Login |
| GET | `/posts` | Não | Lista paginada (`search`, `page`, `limit`) |
| GET | `/posts/:id` | Não | Detalhe do post |
| POST | `/posts` | Teacher | Criar post |
| PUT | `/posts/:id` | Teacher | Editar post |
| DELETE | `/posts/:id` | Teacher | Excluir post |
| GET | `/teachers` | Teacher | Lista paginada de professores |
| GET | `/teachers/:id` | Teacher | Detalhe professor |
| POST | `/teachers` | Teacher | Criar professor |
| PUT | `/teachers/:id` | Teacher | Editar professor |
| DELETE | `/teachers/:id` | Teacher | Excluir professor |
| GET | `/students` | Teacher | Lista paginada de alunos |
| GET | `/students/:id` | Teacher | Detalhe aluno |
| POST | `/students` | Teacher | Criar aluno |
| PUT | `/students/:id` | Teacher | Editar aluno |
| DELETE | `/students/:id` | Teacher | Excluir aluno |

---

## Guia de uso

### Como aluno (sem login)

1. Abra o app
2. Toque em **"Continuar como aluno"** na tela de login
3. Navegue pela lista de posts, use a busca por palavra-chave
4. Filtre por matéria usando os chips de categoria
5. Toque em qualquer post para ler o conteúdo completo

### Como professor

1. Toque em **"Entrar como professor"** e faça login com e-mail e senha
2. **Aba Posts**: veja e crie posts (botão flutuante "Novo post")
3. **Aba Admin**:
   - Gerencie todos os posts (editar, excluir)
   - Toque em "Professores" para CRUD de docentes
   - Toque em "Alunos" para CRUD de discentes
4. Para sair, toque no ícone de logout no Painel Admin

### Comportamentos importantes

- **Busca**: debounce de 400ms — digitar naturalmente sem lag
- **Paginação**: controles de anterior/próxima abaixo das listas (6 itens/página)
- **Exclusão**: sempre exibe diálogo de confirmação antes de deletar
- **Snackbar**: feedback visual após criar, editar ou excluir qualquer item
- **Skeletons**: animação de carregamento enquanto dados são buscados

---

## Telas implementadas

| # | Tela | Perfil |
|---|---|---|
| 1 | Login | Professores |
| 2 | Lista de Posts | Todos |
| 3 | Detalhe do Post | Todos |
| 4 | Criar Post | Professor |
| 5 | Editar Post | Professor |
| 6 | Painel Admin | Professor |
| 7 | Listar Professores | Professor |
| 8 | Criar Professor | Professor |
| 9 | Editar Professor | Professor |
| 10 | Listar Alunos | Professor |
| 11 | Criar Aluno | Professor |
| 12 | Editar Aluno | Professor |
