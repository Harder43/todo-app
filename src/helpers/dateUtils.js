export const dateUtils = dateString => {
  return new Date(dateString).toLocaleString('ru-Ru', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
