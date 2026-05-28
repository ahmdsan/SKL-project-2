import { useState, useEffect } from 'react'
import TodoItem from './components/TodoItem.jsx'

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks')
    return saved ? JSON.parse(saved) : []
  })
  const [input, setInput] = useState('')

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  function addTask() {
    if (input.trim() === '') return
    const newTask = {
      id: Date.now(),
      text: input.trim(),
      completed: false,
    }
    setTasks([...tasks, newTask])
    setInput('')
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id))
  }

  function toggleTask(id) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') addTask()
  }

  const total = tasks.length
  const done = tasks.filter(t => t.completed).length

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Catatan Tugas</h1>

        <div className="input-row">
          <input
            type="text"
            className="input"
            placeholder="Tambahkan tugas baru..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="btn-add" onClick={addTask}>Tambah</button>
        </div>

        <p className="counter">{done} / {total} tugas selesai</p>

        <div className="list">
          {tasks.length === 0 ? (
            <p className="empty">Belum ada tugas. Tambahkan tugas sekarang!</p>
          ) : (
            tasks.map(task => (
              <TodoItem
                key={task.id}
                task={task}
                onDelete={deleteTask}
                onToggle={toggleTask}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default App
