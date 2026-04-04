import { useEffect, useRef, useState, useCallback } from 'react'
import CheckBoxButton from '../CheckBoxButton/CheckBoxButton'
import TodoEditForm from '../TodoEditForm/TodoEditForm'
import TodoTaskDetails from '../TodoTaskDetails/TodoTaskDetails'
import DeleteTaskButton from '../DeleteTaskButton/DeleteTaskButton'
import { useSortable } from '@dnd-kit/sortable'

export const TodoItem = ({ todo, onDelete, onToggleComplete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const [editDeadline, setEditDeadline] = useState(todo.deadline || '')
  const editFromRef = useRef(null)
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id })

  const style = {
    transform: transform
      ? `translate(${transform.x}px, ${transform.y}px)`
      : undefined,
    transition,
    zIndex: isDragging ? 1 : 'auto',
  }

  const handleSave = useCallback(() => {
    if (editText.trim()) {
      onUpdate(todo.id, editText, editDeadline)
    }
    setIsEditing(false)
  }, [editText, editDeadline, todo.id, onUpdate])

  const handleToggle = () => {
    onToggleComplete(todo.id)
  }
  useEffect(() => {
    const handleClickOutside = e => {
      if (editFromRef.current && !editFromRef.current.contains(e.target)) {
        handleSave()
      }
    }
    if (isEditing) {
      document.addEventListener('click', handleClickOutside)
    }

    return () => {
      document.removeEventListener('click', handleClickOutside)
    }
  }, [isEditing, handleSave])

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      style={style}
      className="group flex items-center 
    justify-between p-4 gap-3 bg-white dark:bg-page-dark rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
      <div
        {...listeners}
        className="h-6 w-4 border-6 border-r-6 border-gray-300 border-dotted mx-0.5 cursor-grab active:cursor-grabbing"></div>
      <div className="flex items-center gap-3">
        <CheckBoxButton todo={todo} handleToggle={handleToggle} />
        {isEditing ? (
          <TodoEditForm
            editText={editText}
            setEditText={setEditText}
            editDeadline={editDeadline}
            setEditDeadline={setEditDeadline}
            innerRef={editFromRef}
            handleSave={handleSave}
          />
        ) : (
          <TodoTaskDetails todo={todo} setIsEditing={setIsEditing} />
        )}
      </div>
      <DeleteTaskButton id={todo.id} onDelete={onDelete} />
    </div>
  )
}
