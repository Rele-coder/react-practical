import Task from './components/Task'
import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')

  function addTask() {
    if (newTask.trim() === '') return

    setTasks([...tasks, {
      id: Date.now(),
      name: newTask,
      completed: false
    }])

    setNewTask('')
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id))
  }

  function toggleTask(id) {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ))
  }

  return (
    <main className="app">
      <h1>My Task Manager</h1>
      <p>Organise your day, one task at a time.</p>

      <div className="task-input">
        <input
          type="text"
          placeholder="Enter a new task"
          value={newTask}
          onChange={(event) => setNewTask(event.target.value)}
        />

        <button onClick={addTask}>Add Task</button>
      </div>

      <h2>My Tasks ({tasks.length})</h2>

      {tasks.length === 0 ? (
        <p>No tasks yet. Add your first task!</p>
      ) : (
        <ul>
          {tasks.map(task => (
  <Task
    key={task.id}
    name={task.name}
    completed={task.completed}
    onToggle={() => toggleTask(task.id)}
    onDelete={() => deleteTask(task.id)}
  />
))}
        </ul>
      )}
    </main>
  )
}

export default App
