// create a to do list
import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  const addTask = () => {
    setTasks([...tasks, newTask]);
    setNewTask('');
  }

  return (
    <div className="container">
      <div className="header">
        <h1>To Do List</h1>
      </div>
      <input value={newTask} onChange={(e) => setNewTask(e.target.value)}/>
      <button className="button" onClick={addTask}>Add Task</button>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;