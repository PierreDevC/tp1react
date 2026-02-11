import { useState } from 'react';

function TodoList() {
    const [tasks, setTasks] = useState([]);
    const [inputValue, setInputValue] = useState('');

    const addTask = () => {
        if (inputValue.trim() !== '') {
            setTasks([...tasks, inputValue]);
            setInputValue('');
        }
    };

    return (
        <div>
            <h3>Ma Liste de Tâches</h3>
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Entrez une tâche..."
            />
            <button onClick={addTask}>+ Ajouter</button>

            <ul>
                {tasks.map((task, index) => (
                    <li key={index}>✓ {task}</li>
                ))}
            </ul>
        </div>
    );
}

export default TodoList;