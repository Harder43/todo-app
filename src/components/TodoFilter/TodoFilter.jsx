export default function TodoFilter({ filter, setFilter }) {
  const buttonClasses = currentFilter =>
    `px-4 py-2 rounded transition-color cursor-pointer ${filter === currentFilter ? 'bg-blue-500 text-white' : 'bg-blue-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 hover:bg-gray-400 dark:hover:bg-gray-500'}`

  return (
    <div className="flex flex-col sm:flex-row gap-2 mb-4">
      <button className={buttonClasses('all')} onClick={() => setFilter('all')}>
        Все
      </button>
      <button
        className={buttonClasses('active')}
        onClick={() => setFilter('active')}>
        Не выполненые
      </button>
      <button
        className={buttonClasses('completed')}
        onClick={() => setFilter('completed')}>
        Выполненые
      </button>
    </div>
  )
}
