import { useRecoilState, useRecoilValue } from 'recoil';
import { filterAtom } from '../atoms/tasksAtom';
import { taskStatsSelector } from '../selectors/filteredTasksSelector';
import './Filter.css';

/**
 * Componente de filtros para exibir tarefas por status.
 * Permite alternar entre: Todas, Concluídas e Pendentes.
 */
function Filter() {
  const [filter, setFilter] = useRecoilState(filterAtom);
  const stats = useRecoilValue(taskStatsSelector);

  const filters = [
    { key: 'all', label: 'Todas', count: stats.total },
    { key: 'pending', label: 'Pendentes', count: stats.pending },
    { key: 'completed', label: 'Concluídas', count: stats.completed },
  ];

  return (
    <div className="filter-container">
      {filters.map(({ key, label, count }) => (
        <button
          key={key}
          className={`filter-button ${filter === key ? 'active' : ''}`}
          onClick={() => setFilter(key)}
        >
          {label}
          <span className="filter-count">{count}</span>
        </button>
      ))}
    </div>
  );
}

export default Filter;
