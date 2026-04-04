import { LOCAL_STORAGE_KEY } from '../Constants/Todo'

export const useLocalStorage = () => {
  const loadFromLocalStorage = () => {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY)
    return data ? JSON.parse(data) : []
  }

  const savedToLocalStorage = todos => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(todos))
  }
  return { loadFromLocalStorage, savedToLocalStorage }
}
