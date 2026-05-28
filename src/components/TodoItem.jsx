function TodoItem({ task, onDelete, onToggle }) {
  return (
    <div className={`todo-item ${task.completed ? 'completed' : ''}`}>
      <div className="todo-left">
        <button
          className="btn-check"
          onClick={() => onToggle(task.id)}
          title={task.completed ? 'Tandai belum selesai' : 'Tandai selesai'}
        >
          {task.completed ? '✓' : '○'}
        </button>
        <span className="todo-text">{task.text}</span>
      </div>
      <button className="btn-delete" onClick={() => onDelete(task.id)}>
        Hapus
      </button>
    </div>
  )
}

export default TodoItem
