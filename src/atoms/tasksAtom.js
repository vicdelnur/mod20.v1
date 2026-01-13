import { atom } from 'recoil';

/**
 * Átomo que armazena a lista de tarefas.
 * Cada tarefa possui: id, text (descrição), completed (status)
 */
export const tasksAtom = atom({
  key: 'tasksAtom',
  default: [],
});

/**
 * Átomo que armazena o filtro atual da aplicação.
 * Valores possíveis: 'all' | 'completed' | 'pending'
 */
export const filterAtom = atom({
  key: 'filterAtom',
  default: 'all',
});
