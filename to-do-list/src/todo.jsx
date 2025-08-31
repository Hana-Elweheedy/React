import { useState } from "react";
import "./App.css";

function Todo() {
  const [task, setTask] = useState("");     
  const [tasks, setTasks] = useState([]);   

  const addTask = () => {
    if (!task) return; 
    setTasks([...tasks, task]);
    setTask(""); 
  };

  const removeTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h1>📝To-Do List</h1>

      <div className="input-box">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Write your task..."
        />
        <button onClick={addTask}>➕ Add</button>
      </div>

      <ul className="todo-list">
        {tasks.map((t, i) => (
          <li key={i}>
            {t}
            <button className="remove-button" onClick={() => removeTask(i)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;