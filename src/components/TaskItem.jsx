import { useSetRecoilState } from 'recoil';
import { tasksAtom } from '../atoms/tasksAtom';
import './TaskItem.css';

/**
 * Componente que representa uma tarefa individual.
 * Permite marcar como concluída ou remover a tarefa.
 */
function TaskItem({ task }) {
  const setTasks = useSetRecoilState(tasksAtom);

  /**
   * Alterna o status de conclusão da tarefa.
   */
  const handleToggle = () => {
    setTasks((prevTasks) =>
      prevTasks.map((t) =>
        t.id === task.id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  /**
   * Remove a tarefa da lista.
   */
  const handleRemove = () => {
    setTasks((prevTasks) => prevTasks.filter((t) => t.id !== task.id));
  };

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <button
        className="toggle-button"
        onClick={handleToggle}
        aria-label={task.completed ? 'Marcar como pendente' : 'Marcar como concluída'}
      >
        <span className="checkbox">
          {task.completed && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </span>
      </button>
      
      <span className="task-text">{task.text}</span>
      
      <button
        className="remove-button"
        onClick={handleRemove}
        aria-label="Remover tarefa"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </li>
  );
}

export default TaskItem;
