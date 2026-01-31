const TaskCardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm animate-pulse">
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-4" />
      <div className="h-3 bg-gray-200 rounded w-full mb-2" />
      <div className="h-3 bg-gray-200 rounded w-5/6" />

      <div className="mt-4 flex gap-3">
        <div className="h-4 w-4 bg-gray-200 rounded" />
        <div className="h-4 w-4 bg-gray-200 rounded" />
      </div>
    </div>
  )
}

export default TaskCardSkeleton