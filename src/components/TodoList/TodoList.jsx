import { TodoItem } from '../TodoItem/TodoItem'
export default function TodoList({
  todos,
  setDeletingId,
  toggleComplete,
  handleUpdate,
}) {
  return (
    <div className="flex flex-col gap-3">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={() => setDeletingId(todo.id)}
          onToggleComplete={toggleComplete}
          onUpdate={handleUpdate}
        />
      ))}
    </div>
  )
}
