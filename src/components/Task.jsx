function Task({ name, completed, onToggle, onDelete }) {
  return (
    <li>
      <span
        onClick={onToggle}
        className={completed ? 'completed' : ''}
      >
        {name}
      </span>

      <button onClick={onDelete}>Delete</button>
    </li>
  )
}

export default Task