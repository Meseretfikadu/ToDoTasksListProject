import { useEffect, useState } from "react"; 
import { useDispatch, useSelector } from "react-redux"; 
import TaskForm from "./components/TaskForm"; 

import TaskCard from "./components/TaskCard";
import { type Task } from "./models/Task"; 
import type { RootState, AppDispatch } from "./store/store"; 
 
import { fetchTasks } from "./store/tasksThunks";
 
import { addTask, updateTask, toggleTask, deleteTask } from "./store/tasksSlice";
import TaskCardSkeleton from "./components/TaskCardSkeleton"; 
 
const App = () => { 
  const dispatch = useDispatch<AppDispatch>(); 
  const { tasks, loading, error } = useSelector( 
    (state: RootState) => state.tasks, 
  ); 
 
  const [selectedTask, setSelectedTask] = useState<Task | null>(null); 
  const [filter, setFilter] = useState<"all" | "completed" | "active">("all"); 
 
  const filteredTasks = tasks.filter((task) => { 
    if (filter === "completed") return task.completed; 
    if (filter === "active") return !task.completed; 
    return true; 
  }); 
 
  useEffect(() => { 
    dispatch(fetchTasks()); 
  }, [dispatch]); 
 
  const handleSave = (task: Task) => { 
    if (task.id) { 
      dispatch(updateTask(task)); 
    } else { 
      dispatch( 
        addTask({ 
          ...task, 
          id: Date.now(), 
          completed: false, 
        }), 
      ); 
    } 
    setSelectedTask(null); 
  }; 
 
  return ( 
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100"> 
      <div className="max-w-6xl mx-auto px-6 py-10"> 
        <h1 className="text-4xl font-extrabold text-gray-800 mb-8"> 
          My to do list 😒
        </h1> 
 
        <div className="flex gap-4 mb-6"> 
          <button 
            onClick={() => setFilter("all")} 
            className={`px-4 py-2 rounded ${filter === "all" ? "bg-blue-500 text-white" : "bg-gray-200"}`} 
          > 
            All 
          </button> 
          <button 
            onClick={() => setFilter("active")} 
            className={`px-4 py-2 rounded ${filter === "active" ? "bg-blue-500 text-white" : "bg-gray-200"}`} 
          > 
            Active 
          </button> 
          <button 
            onClick={() => setFilter("completed")} 
            className={`px-4 py-2 rounded ${filter === "completed" ? "bg-blue-500 text-white" : "bg-gray-200"}`} 
          > 
            Completed 
          </button> 
        </div> 
        {error && <p className="text-red-500">{error}</p>} 
 
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8"> 
          <div className="lg:col-span-1"> 
            <TaskForm onSubmit={handleSave} selectedTask={selectedTask} /> 
          </div> 
 
          <div className="lg:col-span-2"> 
            <div className="grid sm:grid-cols-2 gap-6"> 
              {loading 
                ? Array.from({ length: 6 }).map((_, i) => ( 
                    <TaskCardSkeleton key={i} /> 
                  )) 
                : filteredTasks.map((task) => ( 
                    <TaskCard 
                      key={task.id} 
                      task={task} 
                      onEdit={setSelectedTask} 
                      onToggle={(id) => dispatch(toggleTask(id))} 
                      onDelete={(id) => dispatch(deleteTask(id))} 
                    /> 
                  ))} 
            </div> 
          </div> 
        </div> 
      </div> 
    </div> 
  ); 
}; 
 
export default App;