export default function DeadLineBlock({
  showDeadlineInput,
  setShowDeadlineInput,
  deadline,
  setDeadline,
}) {
  return (
    <>
      {showDeadlineInput && (
        <div className="flex items-center gap-2 text-gray-500  mt-2">
          <input
            className="p-2 border border-blue-400 rounded flex-1"
            type="datetime-local"
            value={deadline}
            onChange={e => setDeadline(e.target.value)}
          />
          <button
            className=" p-2 hover:text-gray-700 cursor-pointer"
            type="button"
            onClick={() => {
              setDeadline('')
              setShowDeadlineInput(false)
            }}>
            Отмена
          </button>
        </div>
      )}
      {!showDeadlineInput && (
        <button
          className="self-start text-sm p-2 text-blue-500 hover:text-blue-700 cursor-pointer"
          type="button"
          onClick={() => {
            setShowDeadlineInput(true)
          }}>
          + Добавить дедлайн
        </button>
      )}
    </>
  )
}
