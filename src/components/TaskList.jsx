import { useRecoilValue } from 'recoil';
import { filteredTasksSelector } from '../selectors/filteredTasksSelector';
import TaskItem from './TaskItem';
import './TaskList.css';

/**
 * Componente que exibe a lista de tarefas filtradas.
 * Utiliza o seletor filteredTasksSelector para obter as tarefas com base no filtro atual.
 */
function TaskList() {
  const filteredTasks = useRecoilValue(filteredTasksSelector);

  if (filteredTasks.length === 0) {
    return (
      <div className="task-list-empty">
        <div className="empty-icon">📝</div>
        <p>Nenhuma tarefa encontrada</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {filteredTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}

export default TaskList;
