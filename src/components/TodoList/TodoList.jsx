import { DndContext, closestCenter } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { TodoItem } from '../TodoItem/TodoItem'
export default function TodoList({
  todos,
  setDeletingId,
  toggleComplete,
  handleUpdate,
  onReorder,
}) {
  const handleDragEnd = event => {
    const { active, over } = event
    if (!over || active.id !== over.id) {
      onReorder(active.id, over?.id)
    }
  }
  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext
        items={todos.map(t => t.id)}
        strategy={verticalListSortingStrategy}>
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
      </SortableContext>
    </DndContext>
  )
}
