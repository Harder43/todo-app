import { useState, useEffect } from 'react'
import { useLocalStorage } from './useToLocalStorage'
import { useTodoActions } from './useTodoActions'
import { useTodoApi } from './useTodoApi'
import { useTodoHelpers } from './useTodoHelpers'

export const useTodoManagement = () => {
  const [todos, setTodos] = useState([])
  const [deletingId, setDeletingId] = useState(null)
  const [isDeletingCompleted, setIsDeletingCompleted] = useState(false)
  const { loadFromLocalStorage, savedToLocalStorage } = useLocalStorage()
  const { fetchTodos, createTodo, updateTodo } = useTodoApi()
  const { sortedSavedTodos, createNewTodo, updateTodoData } = useTodoHelpers()

  useEffect(() => {
    const loadInitialData = async () => {
      const savedTodos = sortedSavedTodos(loadFromLocalStorage())

      setTodos(savedTodos)
      try {
        const serverTodos = await fetchTodos()
        const sortedServerTodos = sortedSavedTodos(serverTodos)
        setTodos(sortedServerTodos)
        savedToLocalStorage(sortedServerTodos)
      } catch (error) {
        console.log('Ошибка загрузки данных', error)
      }
    }
    loadInitialData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const actions = useTodoActions({
    todos,
    setTodos,
    createNewTodo,
    createTodo,
    savedToLocalStorage,
    updateTodoData,
    updateTodo,
    setIsDeletingCompleted,
  })

  return {
    todos,
    setTodos,
    deletingId,
    setDeletingId,
    isDeletingCompleted,
    setIsDeletingCompleted,
    ...actions,
  }
}
