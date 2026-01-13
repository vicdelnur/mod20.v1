import { selector } from 'recoil';
import { tasksAtom, filterAtom } from '../atoms/tasksAtom';

/**
 * Seletor que retorna as tarefas filtradas com base no filtro atual.
 * - 'all': retorna todas as tarefas
 * - 'completed': retorna apenas tarefas concluídas
 * - 'pending': retorna apenas tarefas pendentes
 */
export const filteredTasksSelector = selector({
  key: 'filteredTasksSelector',
  get: ({ get }) => {
    const tasks = get(tasksAtom);
    const filter = get(filterAtom);

    switch (filter) {
      case 'completed':
        return tasks.filter((task) => task.completed);
      case 'pending':
        return tasks.filter((task) => !task.completed);
      case 'all':
      default:
        return tasks;
    }
  },
});

/**
 * Seletor que retorna estatísticas das tarefas.
 */
export const taskStatsSelector = selector({
  key: 'taskStatsSelector',
  get: ({ get }) => {
    const tasks = get(tasksAtom);
    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const pending = total - completed;

    return {
      total,
      completed,
      pending,
    };
  },
});
