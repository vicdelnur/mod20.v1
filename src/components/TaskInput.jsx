import { useState } from 'react';
import { useSetRecoilState } from 'recoil';
import { tasksAtom } from '../atoms/tasksAtom';
import './TaskInput.css';

/**
 * Componente para adicionar novas tarefas.
 * Utiliza o átomo tasksAtom para adicionar tarefas à lista global.
 */
function TaskInput() {
  const [inputValue, setInputValue] = useState('');
  const setTasks = useSetRecoilState(tasksAtom);

  /**
   * Adiciona uma nova tarefa à lista se o campo não estiver vazio.
   */
  const handleAddTask = (e) => {
    e.preventDefault();
    
    const trimmedValue = inputValue.trim();
    if (!trimmedValue) return;

    const newTask = {
      id: Date.now(),
      text: trimmedValue,
      completed: false,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
    setInputValue('');
  };

  return (
    <form className="task-input-container" onSubmit={handleAddTask}>
      <input
        type="text"
        className="task-input"
        placeholder="O que você precisa fazer?"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button type="submit" className="add-button">
        Adicionar
      </button>
    </form>
  );
}

export default TaskInput;
