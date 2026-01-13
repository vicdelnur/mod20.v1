# 📝 Minhas Tarefas - To-do List com Recoil

Aplicação React para gerenciamento de tarefas utilizando **Recoil** como ferramenta de gerenciamento de estado global.

## 🚀 Funcionalidades

- ✅ Adicionar novas tarefas
- ✅ Marcar tarefas como concluídas
- ✅ Remover tarefas
- ✅ Filtrar por status (Todas, Pendentes, Concluídas)
- ✅ Contador de tarefas por categoria

## 📁 Estrutura do Projeto

```
src/
├── atoms/
│   └── tasksAtom.js        # Átomos para tarefas e filtro
├── selectors/
│   └── filteredTasksSelector.js  # Seletores para tarefas filtradas
├── components/
│   ├── TaskInput.jsx       # Campo para adicionar tarefas
│   ├── TaskInput.css
│   ├── TaskItem.jsx        # Item individual da tarefa
│   ├── TaskItem.css
│   ├── TaskList.jsx        # Lista de tarefas
│   ├── TaskList.css
│   ├── Filter.jsx          # Botões de filtro
│   └── Filter.css
├── App.jsx                 # Componente principal
├── App.css
├── main.jsx                # Ponto de entrada com RecoilRoot
└── index.css               # Estilos globais
```

## 🔧 Conceitos de Recoil Utilizados

### Átomos

- **`tasksAtom`**: Armazena a lista de tarefas (id, text, completed)
- **`filterAtom`**: Armazena o filtro atual ('all' | 'completed' | 'pending')

### Seletores

- **`filteredTasksSelector`**: Retorna tarefas filtradas com base no filtro selecionado
- **`taskStatsSelector`**: Retorna estatísticas (total, concluídas, pendentes)

### Hooks Utilizados

- `useRecoilState`: Para ler e escrever átomos.
- `useRecoilValue`: Para ler valores de átomos/seletores
- `useSetRecoilState`: Para apenas escrever em átomos

## 🛠️ Como Executar

```bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev
```

Acesse: http://localhost:5173

## 📦 Dependências

- React 19
- Recoil
- Vite

## 🎨 Design

Interface moderna com tema quente/terroso, utilizando:
- Fonte: Outfit (Google Fonts)
- Animações suaves
- Design responsivo
- Acessibilidade (aria-labels)
