import { useState } from 'react'
import Header from '../Header/Header'
import { AddTodo } from '../AddTodo/AddTodo'
import TodoList from '../TodoList/TodoList'
import TodoFilter from '../TodoFilter/TodoFilter'

export default function MainContent({
  onAdd,
  todos,
  setDeletingId,
  toggleComplete,
  handleUpdate,
  onReorder,
}) {
  const [filter, setFilter] = useState('all')

  const filteredTodos = todos.filter(todo => {
    if (filter === 'completed') return todo.completed
    if (filter === 'active') return !todo.completed
    return true
  })
  return (
    <div className="mx-auto flex flex-col gap-3">
      <Header />
      <AddTodo onAdd={onAdd} />
      <TodoFilter filter={filter} setFilter={setFilter} />
      <TodoList
        todos={filteredTodos}
        setDeletingId={setDeletingId}
        toggleComplete={toggleComplete}
        handleUpdate={handleUpdate}
        onReorder={onReorder}
      />
    </div>
  )
}
