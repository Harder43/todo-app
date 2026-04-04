import Header from '../Header/Header'
import { AddTodo } from '../AddTodo/AddTodo'
import TodoList from '../TodoList/TodoList'

export default function MainContent({
  onAdd,
  todos,
  setDeletingId,
  toggleComplete,
  handleUpdate,
}) {
  return (
    <div className="mx-auto flex flex-col gap-3">
      <Header />
      <AddTodo onAdd={onAdd} />
      <TodoList
        todos={todos}
        setDeletingId={setDeletingId}
        toggleComplete={toggleComplete}
        handleUpdate={handleUpdate}
      />
    </div>
  )
}
