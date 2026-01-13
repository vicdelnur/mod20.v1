import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import Filter from './components/Filter';
import './App.css';

/**
 * Componente principal da aplicação de gerenciamento de tarefas.
 * Organiza o layout e renderiza os componentes de input, filtro e lista.
 */
function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="app-logo">✨</div>
        <h1 className="app-title">Minhas Tarefas</h1>
        <p className="app-subtitle">Organize seu dia de forma simples</p>
      </header>

      <main className="app-main">
        <TaskInput />
        <Filter />
        <TaskList />
      </main>

      <footer className="app-footer">
        Feito com <span>♥</span> usando React + Recoil
      </footer>
    </div>
  );
}

export default App;
